import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import http from 'node:http';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';

function getCliArg(flag: string): string | undefined {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === flag && args[i + 1]) {
      return args[i + 1];
    }
    if (arg.startsWith(`${flag}=`)) {
      return arg.slice(flag.length + 1);
    }
  }
  return undefined;
}

const PORT = Number(getCliArg('--port') || process.env.PORT) || 3000;
const HOST = getCliArg('--host') || process.env.HOST || '0.0.0.0';
const ADMIN_RECIPIENT_EMAIL = 'info.averonworkforce.inc@gmail.com';
const RECRUITER_RECIPIENT_EMAIL = 'recruiter.averon@outlook.com';
const ADMIN_DESK_ACCESS_EMAIL = (
  process.env.ADMIN_DESK_EMAIL?.trim() || 'averon.executive.dezk@outlook.com'
).toLowerCase();
const DATA_DIR = path.resolve(import.meta.dirname, 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

// Server-side AES-256-GCM encryption key for persisted submissions & uploaded documents
const VAULT_ENCRYPTION_KEY = (() => {
  const envKey = process.env.DATA_ENCRYPTION_KEY?.trim();
  const seed = envKey || `${process.env.ADMIN_ACCESS_CODE?.trim() || ADMIN_DESK_ACCESS_EMAIL}:${path.resolve(import.meta.dirname)}`;
  return crypto.scryptSync(seed, 'averon-workforce-aes256gcm-vault-v1', 32);
})();

// Runtime HMAC-SHA256 signing key for short-lived admin Bearer sessions
const ADMIN_SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const ADMIN_SESSION_TTL_MS = 30 * 60 * 1000;
const ADMIN_RATE_WINDOW_MS = 15 * 60 * 1000;
const ADMIN_MAX_FAILURES = 5;
const ADMIN_LOCKOUT_MS = 15 * 60 * 1000;

interface AdminSessionRecord {
  expiresAt: number;
  issuedAt: number;
}

interface AdminRateState {
  failures: number;
  firstFailureAt: number;
  lockedUntil: number;
}

const activeAdminSessions = new Map<string, AdminSessionRecord>();
const adminRateLimitByIp = new Map<string, AdminRateState>();

const VAULT_FILE_MAGIC = Buffer.from('AVENC1', 'ascii');

function encryptVaultBuffer(plaintext: Buffer): Buffer {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', VAULT_ENCRYPTION_KEY, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return Buffer.concat([VAULT_FILE_MAGIC, iv, authTag, ciphertext]);
}

function decryptVaultBuffer(payload: Buffer): Buffer {
  if (
    payload.length > VAULT_FILE_MAGIC.length + 28 &&
    payload.subarray(0, VAULT_FILE_MAGIC.length).equals(VAULT_FILE_MAGIC)
  ) {
    const ivStart = VAULT_FILE_MAGIC.length;
    const tagStart = ivStart + 12;
    const dataStart = tagStart + 16;
    const iv = payload.subarray(ivStart, tagStart);
    const authTag = payload.subarray(tagStart, dataStart);
    const ciphertext = payload.subarray(dataStart);
    const decipher = crypto.createDecipheriv('aes-256-gcm', VAULT_ENCRYPTION_KEY, iv);
    decipher.setAuthTag(authTag);
    return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  }
  return payload;
}

interface StoredAttachment {
  fileName: string;
  storedFile: string;
  mimeType: string;
  sizeBytes: number;
}

interface ApplicationRecord {
  id: string;
  reference: string;
  type: 'application';
  submittedAt: string;
  fullName: string;
  email: string;
  country: string;
  primaryDiscipline: string;
  yearsExperience: string;
  areasOfInterest: string[];
  portfolioOrCvLink: string;
  cvAttachment?: StoredAttachment;
  passportPhotoAttachment?: StoredAttachment;
  introduction: string;
  acceptedTerms: boolean;
  emailDelivery: {
    status: 'delivered' | 'queued' | 'stored_only';
    channel: string;
    detail?: string;
    recipients?: string[];
  };
}

interface InquiryRecord {
  id: string;
  reference: string;
  type: 'inquiry';
  submittedAt: string;
  name: string;
  email: string;
  department: string;
  subject: string;
  message: string;
  emailDelivery: {
    status: 'delivered' | 'queued' | 'stored_only';
    channel: string;
    detail?: string;
    recipients?: string[];
  };
}

interface InsightRecord {
  id: string;
  reference: string;
  type: 'insight';
  submittedAt: string;
  verifiedAt?: string;
  freelancerName: string;
  email: string;
  discipline: string;
  country: string;
  coordinationFocus:
    | 'Briefing Clarity'
    | 'Coordinator Support'
    | 'Milestone Review'
    | 'AverPay Settlement';
  projectReference?: string;
  quote: string;
  status: 'pending' | 'verified' | 'archived';
  emailDelivery: {
    status: 'delivered' | 'queued' | 'stored_only';
    channel: string;
    detail?: string;
    recipients?: string[];
  };
}

interface SubmissionsStore {
  applications: ApplicationRecord[];
  inquiries: InquiryRecord[];
  insights: InsightRecord[];
}

interface EncryptedStoreEnvelope {
  format: 'avenc-json-v1';
  iv: string;
  tag: string;
  ciphertext: string;
}

async function saveStore(store: SubmissionsStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true, mode: 0o700 });
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', VAULT_ENCRYPTION_KEY, iv);
  const plaintext = Buffer.from(JSON.stringify(store), 'utf8');
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const envelope: EncryptedStoreEnvelope = {
    format: 'avenc-json-v1',
    iv: iv.toString('base64'),
    tag: cipher.getAuthTag().toString('base64'),
    ciphertext: ciphertext.toString('base64'),
  };
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(envelope, null, 2), {
    encoding: 'utf8',
    mode: 0o600,
  });
}

async function ensureStore(): Promise<SubmissionsStore> {
  await fs.mkdir(DATA_DIR, { recursive: true, mode: 0o700 });
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
    const parsedRaw = JSON.parse(raw) as Partial<EncryptedStoreEnvelope & SubmissionsStore>;
    if (
      parsedRaw.format === 'avenc-json-v1' &&
      typeof parsedRaw.iv === 'string' &&
      typeof parsedRaw.tag === 'string' &&
      typeof parsedRaw.ciphertext === 'string'
    ) {
      const decipher = crypto.createDecipheriv(
        'aes-256-gcm',
        VAULT_ENCRYPTION_KEY,
        Buffer.from(parsedRaw.iv, 'base64')
      );
      decipher.setAuthTag(Buffer.from(parsedRaw.tag, 'base64'));
      const decrypted = Buffer.concat([
        decipher.update(Buffer.from(parsedRaw.ciphertext, 'base64')),
        decipher.final(),
      ]).toString('utf8');
      const parsed = JSON.parse(decrypted) as Partial<SubmissionsStore>;
      return {
        applications: Array.isArray(parsed.applications) ? parsed.applications : [],
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        insights: Array.isArray(parsed.insights) ? parsed.insights : [],
      };
    }

    const legacy: SubmissionsStore = {
      applications: Array.isArray(parsedRaw.applications) ? parsedRaw.applications : [],
      inquiries: Array.isArray(parsedRaw.inquiries) ? parsedRaw.inquiries : [],
      insights: Array.isArray(parsedRaw.insights) ? parsedRaw.insights : [],
    };
    await saveStore(legacy);
    return legacy;
  } catch {
    const initial: SubmissionsStore = { applications: [], inquiries: [], insights: [] };
    await saveStore(initial);
    return initial;
  }
}

function decodeBase64Payload(raw: string): Buffer {
  const cleaned = raw.includes(',') ? raw.split(',').pop() || '' : raw;
  return Buffer.from(cleaned.replace(/\s+/g, ''), 'base64');
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function forwardEmailNotification(params: {
  recipients: string[];
  subject: string;
  replyTo: string;
  senderName: string;
  textBody: string;
  structuredFields: Record<string, string>;
  attachments?: Array<{ filename: string; content: string }>;
}): Promise<{
  status: 'delivered' | 'queued' | 'stored_only';
  channel: string;
  detail?: string;
  recipients: string[];
}> {
  const uniqueRecipients = Array.from(new Set(params.recipients.map((r) => r.trim()).filter(Boolean)));
  const targets = uniqueRecipients.length > 0 ? uniqueRecipients : [ADMIN_RECIPIENT_EMAIL];

  // 1. Optional Resend API if configured
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const fromAddress = process.env.RESEND_FROM_EMAIL?.trim() || 'Averon Workforce Desk <onboarding@resend.dev>';
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: targets,
          reply_to: params.replyTo,
          subject: params.subject,
          text: params.textBody,
          ...(params.attachments && params.attachments.length > 0
            ? { attachments: params.attachments }
            : {}),
        }),
      });
      if (res.ok) {
        return { status: 'delivered', channel: 'resend', recipients: targets };
      }
      const errText = await res.text();
      console.warn('Resend delivery notice:', errText);
    } catch (error) {
      console.warn('Resend request failed:', error);
    }
  }

  // 2. Optional Custom Webhook if configured
  const webhookUrl = process.env.SUBMISSION_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipient: targets[0],
          recipients: targets,
          subject: params.subject,
          replyTo: params.replyTo,
          senderName: params.senderName,
          message: params.textBody,
          fields: params.structuredFields,
        }),
      });
      if (res.ok) {
        return { status: 'delivered', channel: 'webhook', recipients: targets };
      }
    } catch (error) {
      console.warn('Webhook delivery failed:', error);
    }
  }

  // 3. Direct FormSubmit AJAX relay to designated desk recipient(s)
  const originUrl = process.env.APP_URL?.trim() || 'https://averonworkforce.com';
  try {
    const relayResults = await Promise.all(
      targets.map(async (recipient) => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 7000);
        try {
          const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
            method: 'POST',
            signal: controller.signal,
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              Origin: originUrl,
              Referer: `${originUrl.replace(/\/$/, '')}/`,
            },
            body: JSON.stringify({
              _subject: params.subject,
              _replyto: params.replyTo,
              _template: 'table',
              _captcha: 'false',
              name: params.senderName,
              email: params.replyTo,
              ...params.structuredFields,
            }),
          });
          clearTimeout(timeoutId);
          if (res.ok) {
            const payload = (await res.json().catch(() => ({}))) as {
              success?: string | boolean;
              message?: string;
            };
            if (payload.success === true || payload.success === 'true') {
              return { recipient, status: 'delivered' as const, detail: payload.message };
            }
            return {
              recipient,
              status: 'queued' as const,
              detail: payload.message || 'Verification pending in recipient inbox',
            };
          }
          return { recipient, status: 'stored_only' as const, detail: `HTTP ${res.status}` };
        } catch {
          clearTimeout(timeoutId);
          return { recipient, status: 'stored_only' as const, detail: 'Relay unreachable' };
        }
      })
    );

    const anyDelivered = relayResults.some((r) => r.status === 'delivered');
    const anyQueued = relayResults.some((r) => r.status === 'queued');

    if (anyDelivered || anyQueued) {
      return {
        status: anyDelivered ? 'delivered' : 'queued',
        channel: 'formsubmit',
        recipients: targets,
        detail: relayResults.map((r) => `${r.recipient}: ${r.status}`).join('; '),
      };
    }
  } catch (error) {
    console.warn('FormSubmit relay skipped or unreachable:', error);
  }

  return {
    status: 'stored_only',
    channel: 'local_archive',
    recipients: targets,
    detail: 'Saved securely in server submission archive',
  };
}

function constantTimeMatches(candidate: string, expected: string): boolean {
  if (!candidate || !expected) return false;
  const candidateHash = crypto.createHash('sha256').update(candidate).digest();
  const expectedHash = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

function getClientIp(req: Request): string {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0]?.trim();
  return forwarded || req.ip || req.socket.remoteAddress || 'unknown';
}

function getAdminLockRemainingSeconds(ip: string): number {
  const entry = adminRateLimitByIp.get(ip);
  if (!entry) return 0;
  const now = Date.now();
  if (entry.lockedUntil > now) {
    return Math.ceil((entry.lockedUntil - now) / 1000);
  }
  if (now - entry.firstFailureAt > ADMIN_RATE_WINDOW_MS) {
    adminRateLimitByIp.delete(ip);
  }
  return 0;
}

function recordAdminFailure(ip: string): number {
  const now = Date.now();
  const existing = adminRateLimitByIp.get(ip);
  if (!existing || now - existing.firstFailureAt > ADMIN_RATE_WINDOW_MS) {
    adminRateLimitByIp.set(ip, { failures: 1, firstFailureAt: now, lockedUntil: 0 });
    return 0;
  }
  const nextFailures = existing.failures + 1;
  const lockedUntil = nextFailures >= ADMIN_MAX_FAILURES ? now + ADMIN_LOCKOUT_MS : 0;
  adminRateLimitByIp.set(ip, {
    failures: nextFailures,
    firstFailureAt: existing.firstFailureAt,
    lockedUntil,
  });
  return lockedUntil > now ? Math.ceil((lockedUntil - now) / 1000) : 0;
}

function clearAdminFailures(ip: string): void {
  adminRateLimitByIp.delete(ip);
}

function issueAdminSessionToken(): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + ADMIN_SESSION_TTL_MS;
  const jti = crypto.randomUUID();
  const payload = { sub: 'averon-admin-desk', jti, iat: now, exp: expiresAt };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sigB64 = crypto
    .createHmac('sha256', ADMIN_SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
  activeAdminSessions.set(jti, { issuedAt: now, expiresAt });
  if (activeAdminSessions.size > 100) {
    for (const [key, sess] of activeAdminSessions.entries()) {
      if (sess.expiresAt <= now) {
        activeAdminSessions.delete(key);
      }
    }
  }
  return { token: `${payloadB64}.${sigB64}`, expiresAt };
}

function verifyAdminBearerToken(token: string): { jti: string; expiresAt: number } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;
  const expectedSig = crypto
    .createHmac('sha256', ADMIN_SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
  if (!constantTimeMatches(sigB64, expectedSig)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      sub?: string;
      jti?: string;
      exp?: number;
    };
    if (parsed.sub !== 'averon-admin-desk' || !parsed.jti || typeof parsed.exp !== 'number') {
      return null;
    }
    if (parsed.exp <= Date.now()) {
      activeAdminSessions.delete(parsed.jti);
      return null;
    }
    const active = activeAdminSessions.get(parsed.jti);
    if (!active || active.expiresAt <= Date.now()) {
      activeAdminSessions.delete(parsed.jti);
      return null;
    }
    return { jti: parsed.jti, expiresAt: parsed.exp };
  } catch {
    return null;
  }
}

function verifyAdminSessionRequest(req: Request, res: Response): { jti: string; expiresAt: number } | null {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const ip = getClientIp(req);
  const lockSeconds = getAdminLockRemainingSeconds(ip);
  if (lockSeconds > 0) {
    res.setHeader('Retry-After', String(lockSeconds));
    res.status(429).json({
      error: `Access temporarily locked after repeated invalid attempts. Try again in ${Math.ceil(lockSeconds / 60)} minute(s).`,
    });
    return null;
  }

  const authHeader = String(req.headers.authorization || '').trim();
  if (!authHeader.startsWith('Bearer ')) {
    recordAdminFailure(ip);
    res.status(401).json({ error: 'Authenticated executive session is required.' });
    return null;
  }
  const token = authHeader.slice(7).trim();
  const verified = verifyAdminBearerToken(token);
  if (!verified) {
    recordAdminFailure(ip);
    res.status(401).json({ error: 'Session expired or invalid. Please verify again.' });
    return null;
  }
  return verified;
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function computeCrc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosDateTime(date: Date): { dosTime: number; dosDate: number } {
  const year = Math.min(2099, Math.max(1980, date.getFullYear()));
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);
  const dosTime = ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f);
  const dosDate = (((year - 1980) & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f);
  return { dosTime, dosDate };
}

function buildZipArchive(entries: Array<{ name: string; data: Buffer; mtime?: Date }>): Buffer {
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  const precompressedExts = new Set([
    '.png',
    '.jpg',
    '.jpeg',
    '.webp',
    '.gif',
    '.ico',
    '.woff',
    '.woff2',
    '.pdf',
    '.zip',
  ]);

  for (const entry of entries) {
    const cleanName = entry.name.replace(/\\/g, '/').replace(/^\/+/, '');
    const nameBuf = Buffer.from(cleanName, 'utf8');
    const uncompressed = entry.data;
    const crc = computeCrc32(uncompressed);
    const ext = path.extname(cleanName).toLowerCase();
    const shouldCompress = uncompressed.length > 0 && !precompressedExts.has(ext);
    const compressed = shouldCompress ? zlib.deflateRawSync(uncompressed, { level: 6 }) : uncompressed;
    const method = shouldCompress ? 8 : 0;
    const { dosTime, dosDate } = toDosDateTime(entry.mtime || new Date());

    const localHeader = Buffer.alloc(30 + nameBuf.length);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(uncompressed.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);
    nameBuf.copy(localHeader, 30);

    const centralHeader = Buffer.alloc(46 + nameBuf.length);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(uncompressed.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);
    nameBuf.copy(centralHeader, 46);

    localParts.push(localHeader, compressed);
    centralParts.push(centralHeader);
    offset += localHeader.length + compressed.length;
  }

  const centralDirectory = Buffer.concat(centralParts);
  const endRecord = Buffer.alloc(22);
  endRecord.writeUInt32LE(0x06054b50, 0);
  endRecord.writeUInt16LE(0, 4);
  endRecord.writeUInt16LE(0, 6);
  endRecord.writeUInt16LE(entries.length, 8);
  endRecord.writeUInt16LE(entries.length, 10);
  endRecord.writeUInt32LE(centralDirectory.length, 12);
  endRecord.writeUInt32LE(offset, 16);
  endRecord.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirectory, endRecord]);
}

async function collectProjectExportEntries(): Promise<
  Array<{ name: string; data: Buffer; mtime?: Date }>
> {
  const projectRoot = path.resolve(import.meta.dirname);
  const rootFiles = [
    'package.json',
    'tsconfig.json',
    'vite.config.ts',
    'metadata.json',
    'index.html',
    'server.ts',
    '.env.example',
    '.gitignore',
  ];
  const entries: Array<{ name: string; data: Buffer; mtime?: Date }> = [];

  for (const relName of rootFiles) {
    const absPath = path.resolve(projectRoot, relName);
    if (!absPath.startsWith(projectRoot + path.sep)) continue;
    try {
      const stat = await fs.stat(absPath);
      if (!stat.isFile()) continue;
      const data = await fs.readFile(absPath);
      entries.push({ name: relName, data, mtime: stat.mtime });
    } catch {
      // Optional root file missing; skip cleanly
    }
  }

  const walkDir = async (relDir: string) => {
    const absDir = path.resolve(projectRoot, relDir);
    if (!absDir.startsWith(projectRoot + path.sep)) return;
    let dirItems: import('node:fs').Dirent[] = [];
    try {
      dirItems = await fs.readdir(absDir, { withFileTypes: true });
    } catch {
      return;
    }
    dirItems.sort((a, b) => a.name.localeCompare(b.name));
    for (const item of dirItems) {
      if (item.name === '.DS_Store' || item.name === 'Thumbs.db' || item.name.startsWith('.env')) {
        continue;
      }
      const childRel = path.posix.join(relDir.replace(/\\/g, '/'), item.name);
      const childAbs = path.resolve(projectRoot, childRel);
      if (!childAbs.startsWith(projectRoot + path.sep)) continue;
      if (item.isDirectory()) {
        await walkDir(childRel);
      } else if (item.isFile()) {
        const stat = await fs.stat(childAbs);
        const data = await fs.readFile(childAbs);
        entries.push({ name: childRel, data, mtime: stat.mtime });
      }
    }
  };

  await walkDir('src');
  await walkDir('public');

  const guideText = [
    'Averon Workforce Inc. — AI Studio & Full-Stack Build Archive',
    '==============================================================',
    '',
    'This archive contains the complete runnable React 19 + Vite + Express (TypeScript) project.',
    '',
    'How to run locally or after importing into AI Studio:',
    '1. Install dependencies: npm install',
    '2. Development server (port 3000): npm run dev',
    '3. Production build & start: npm run build && npm run start',
    '',
    'Optional Environment Secrets (.env / AI Studio Secrets):',
    '- RESEND_API_KEY / RESEND_FROM_EMAIL (optional transactional email relay with PDF/photo attachments)',
    '- ADMIN_ACCESS_CODE / ADMIN_DESK_EMAIL (optional custom Submissions Desk verification override)',
    '- APP_URL (deployment base URL)',
    '',
  ].join('\n');

  entries.push({
    name: 'AI_STUDIO_IMPORT_GUIDE.txt',
    data: Buffer.from(guideText, 'utf8'),
    mtime: new Date(),
  });

  return entries;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'averon-workforce-server' });
  });

  // Freelance Membership Application submission
  app.post('/api/applications', async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const fullName = String(body.fullName || '').trim();
      const email = String(body.email || '').trim();
      const country = String(body.country || '').trim();
      const primaryDiscipline = String(body.primaryDiscipline || '').trim();
      const yearsExperience = String(body.yearsExperience || '').trim();
      const areasOfInterest = Array.isArray(body.areasOfInterest)
        ? body.areasOfInterest.map((item) => String(item).trim()).filter(Boolean)
        : [];
      const portfolioOrCvLink = String(body.portfolioOrCvLink || '').trim();
      const introduction = String(body.introduction || '').trim();
      const acceptedTerms = Boolean(body.acceptedTerms);
      const rawCvFile = (body.cvFile || null) as Record<string, unknown> | null;
      const rawPassportPhoto = (body.passportPhoto || null) as Record<string, unknown> | null;

      if (!fullName || !email || !country || !introduction) {
        res.status(400).json({ error: 'Please complete all required application fields.' });
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ error: 'Please enter a valid email address.' });
        return;
      }

      if (!rawCvFile || !rawCvFile.dataBase64) {
        res.status(400).json({ error: 'Please upload your CV as a PDF document (compulsory).' });
        return;
      }

      const cvFileName = path.basename(String(rawCvFile.fileName || 'cv.pdf').trim()) || 'cv.pdf';
      const cvMimeType = String(rawCvFile.mimeType || 'application/pdf').trim().toLowerCase();
      if (cvMimeType !== 'application/pdf' && !cvFileName.toLowerCase().endsWith('.pdf')) {
        res.status(400).json({ error: 'Your compulsory CV upload must be a PDF file (.pdf).' });
        return;
      }

      const cvBuffer = decodeBase64Payload(String(rawCvFile.dataBase64 || ''));
      if (cvBuffer.length === 0 || cvBuffer.length > 5 * 1024 * 1024) {
        res.status(400).json({ error: 'CV PDF file must be non-empty and under 5 MB.' });
        return;
      }

      if (cvBuffer.subarray(0, 4).toString('ascii') !== '%PDF') {
        res.status(400).json({ error: 'Uploaded CV does not appear to be a valid PDF document.' });
        return;
      }

      let passportPhotoMeta: {
        fileName: string;
        mimeType: string;
        ext: string;
        buffer: Buffer;
        base64Clean: string;
      } | null = null;

      if (rawPassportPhoto && rawPassportPhoto.dataBase64) {
        const photoName = path.basename(String(rawPassportPhoto.fileName || 'passport.jpg').trim()) || 'passport.jpg';
        const rawPhotoMime = String(rawPassportPhoto.mimeType || '').trim().toLowerCase();
        const extMap: Record<string, { ext: string; mime: string }> = {
          'image/jpeg': { ext: 'jpg', mime: 'image/jpeg' },
          'image/jpg': { ext: 'jpg', mime: 'image/jpeg' },
          'image/png': { ext: 'png', mime: 'image/png' },
          'image/webp': { ext: 'webp', mime: 'image/webp' },
        };
        let resolvedPhoto = extMap[rawPhotoMime];
        if (!resolvedPhoto) {
          const lowerPhotoName = photoName.toLowerCase();
          if (lowerPhotoName.endsWith('.jpg') || lowerPhotoName.endsWith('.jpeg')) {
            resolvedPhoto = { ext: 'jpg', mime: 'image/jpeg' };
          } else if (lowerPhotoName.endsWith('.png')) {
            resolvedPhoto = { ext: 'png', mime: 'image/png' };
          } else if (lowerPhotoName.endsWith('.webp')) {
            resolvedPhoto = { ext: 'webp', mime: 'image/webp' };
          }
        }
        if (!resolvedPhoto) {
          res.status(400).json({ error: 'Passport photo must be a JPG, PNG, or WebP image.' });
          return;
        }
        const photoBuffer = decodeBase64Payload(String(rawPassportPhoto.dataBase64 || ''));
        if (photoBuffer.length === 0 || photoBuffer.length > 3 * 1024 * 1024) {
          res.status(400).json({ error: 'Passport photo must be non-empty and under 3 MB.' });
          return;
        }
        passportPhotoMeta = {
          fileName: photoName,
          mimeType: resolvedPhoto.mime,
          ext: resolvedPhoto.ext,
          buffer: photoBuffer,
          base64Clean: photoBuffer.toString('base64'),
        };
      }

      if (!acceptedTerms) {
        res.status(400).json({ error: 'Please confirm the application consent checkbox before submitting.' });
        return;
      }

      const reference = `APP-${new Date().getFullYear()}-${crypto.randomInt(100000, 999999)}`;
      const submittedAt = new Date().toISOString();

      await fs.mkdir(UPLOADS_DIR, { recursive: true, mode: 0o700 });
      const storedCvFile = `${reference}-cv.pdf.enc`;
      await fs.writeFile(path.join(UPLOADS_DIR, storedCvFile), encryptVaultBuffer(cvBuffer), {
        mode: 0o600,
      });

      const cvAttachment: StoredAttachment = {
        fileName: cvFileName,
        storedFile: storedCvFile,
        mimeType: 'application/pdf',
        sizeBytes: cvBuffer.length,
      };

      let passportPhotoAttachment: StoredAttachment | undefined;
      if (passportPhotoMeta) {
        const storedPhotoFile = `${reference}-passport.${passportPhotoMeta.ext}.enc`;
        await fs.writeFile(
          path.join(UPLOADS_DIR, storedPhotoFile),
          encryptVaultBuffer(passportPhotoMeta.buffer),
          { mode: 0o600 }
        );
        passportPhotoAttachment = {
          fileName: passportPhotoMeta.fileName,
          storedFile: storedPhotoFile,
          mimeType: passportPhotoMeta.mimeType,
          sizeBytes: passportPhotoMeta.buffer.length,
        };
      }

      const structuredFields: Record<string, string> = {
        'Reference ID': reference,
        'Submitted At': submittedAt,
        'Applicant Name': fullName,
        'Applicant Email': email,
        'Country of Residence': country,
        'Primary Discipline': primaryDiscipline || 'Not specified',
        'Years Experience': yearsExperience || 'Not specified',
        'Areas of Interest': areasOfInterest.length > 0 ? areasOfInterest.join(', ') : 'None selected',
        'CV Document (PDF)': `${cvAttachment.fileName} (${formatFileSize(cvAttachment.sizeBytes)})`,
        'Passport Photo': passportPhotoAttachment
          ? `${passportPhotoAttachment.fileName} (${formatFileSize(passportPhotoAttachment.sizeBytes)} - for use only if accepted)`
          : 'Not uploaded',
        'Portfolio / Profile Link': portfolioOrCvLink || 'Not provided',
        Introduction: introduction,
      };

      const textBody = Object.entries(structuredFields)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n');

      const emailAttachments: Array<{ filename: string; content: string }> = [
        { filename: cvAttachment.fileName, content: cvBuffer.toString('base64') },
      ];
      if (passportPhotoMeta) {
        emailAttachments.push({
          filename: passportPhotoMeta.fileName,
          content: passportPhotoMeta.base64Clean,
        });
      }

      const emailDelivery = await forwardEmailNotification({
        recipients: [RECRUITER_RECIPIENT_EMAIL, ADMIN_RECIPIENT_EMAIL],
        subject: `Freelance Application [${reference}] - ${fullName}`,
        replyTo: email,
        senderName: fullName,
        textBody,
        structuredFields,
        attachments: emailAttachments,
      });

      const store = await ensureStore();
      const record: ApplicationRecord = {
        id: crypto.randomUUID(),
        reference,
        type: 'application',
        submittedAt,
        fullName,
        email,
        country,
        primaryDiscipline,
        yearsExperience,
        areasOfInterest,
        portfolioOrCvLink,
        cvAttachment,
        passportPhotoAttachment,
        introduction,
        acceptedTerms,
        emailDelivery,
      };

      store.applications.unshift(record);
      await saveStore(store);

      res.status(201).json({
        ok: true,
        reference,
        submittedAt,
        emailDeliveryStatus: emailDelivery.status,
      });
    } catch (error) {
      console.error('Failed to process application submission:', error);
      res.status(500).json({ error: 'Unable to record application right now. Please try again.' });
    }
  });

  // Corporate Contact Inquiry submission
  app.post('/api/inquiries', async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim();
      const department = String(body.department || 'general').trim();
      const subject = String(body.subject || '').trim();
      const message = String(body.message || '').trim();

      if (!name || !email || !subject || !message) {
        res.status(400).json({ error: 'Please complete all required inquiry fields.' });
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ error: 'Please enter a valid email address.' });
        return;
      }

      const reference = `INQ-${new Date().getFullYear()}-${crypto.randomInt(10000, 99999)}`;
      const submittedAt = new Date().toISOString();

      const structuredFields: Record<string, string> = {
        'Reference ID': reference,
        'Submitted At': submittedAt,
        'Sender Name': name,
        'Sender Email': email,
        Department: department,
        Subject: subject,
        Message: message,
      };

      const textBody = Object.entries(structuredFields)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n');

      const recipients =
        department === 'recruitment'
          ? [RECRUITER_RECIPIENT_EMAIL, ADMIN_RECIPIENT_EMAIL]
          : [ADMIN_RECIPIENT_EMAIL];

      const emailDelivery = await forwardEmailNotification({
        recipients,
        subject: `[${department.toUpperCase()}] ${subject} (${reference})`,
        replyTo: email,
        senderName: name,
        textBody,
        structuredFields,
      });

      const store = await ensureStore();
      const record: InquiryRecord = {
        id: crypto.randomUUID(),
        reference,
        type: 'inquiry',
        submittedAt,
        name,
        email,
        department,
        subject,
        message,
        emailDelivery,
      };

      store.inquiries.unshift(record);
      await saveStore(store);

      res.status(201).json({
        ok: true,
        reference,
        submittedAt,
        emailDeliveryStatus: emailDelivery.status,
      });
    } catch (error) {
      console.error('Failed to process inquiry submission:', error);
      res.status(500).json({ error: 'Unable to send inquiry right now. Please try again.' });
    }
  });

  // Public Verified Freelancer Insights for Home Page
  app.get('/api/insights', async (_req: Request, res: Response) => {
    try {
      const store = await ensureStore();
      const verified = store.insights
        .filter((item) => item.status === 'verified')
        .sort((a, b) => {
          const timeA = Date.parse(a.verifiedAt || a.submittedAt) || 0;
          const timeB = Date.parse(b.verifiedAt || b.submittedAt) || 0;
          return timeB - timeA;
        })
        .map((item) => ({
          id: item.id,
          reference: item.reference,
          freelancerName: item.freelancerName,
          discipline: item.discipline,
          country: item.country,
          coordinationFocus: item.coordinationFocus,
          projectReference: item.projectReference || undefined,
          quote: item.quote,
          verifiedAt: item.verifiedAt || item.submittedAt,
        }));
      res.json({ insights: verified });
    } catch (error) {
      console.error('Failed to read verified insights:', error);
      res.status(500).json({ error: 'Unable to load verified insights right now.' });
    }
  });

  // Freelancer Project Coordination Insight Submission (pending coordinator verification)
  app.post('/api/insights', async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const freelancerName = String(body.freelancerName || '').trim();
      const email = String(body.email || '').trim();
      const discipline = String(body.discipline || '').trim();
      const country = String(body.country || '').trim();
      const coordinationFocusRaw = String(body.coordinationFocus || '').trim();
      const projectReference = String(body.projectReference || '').trim();
      const quote = String(body.quote || '').trim();
      const acceptedPublication = Boolean(body.acceptedPublication);

      const allowedFocus = [
        'Briefing Clarity',
        'Coordinator Support',
        'Milestone Review',
        'AverPay Settlement',
      ] as const;
      const coordinationFocus = allowedFocus.includes(
        coordinationFocusRaw as (typeof allowedFocus)[number]
      )
        ? (coordinationFocusRaw as InsightRecord['coordinationFocus'])
        : null;

      if (!freelancerName || !email || !discipline || !country || !coordinationFocus || !quote) {
        res.status(400).json({ error: 'Please complete all required insight fields.' });
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ error: 'Please enter a valid freelancer email address.' });
        return;
      }

      if (quote.length < 24 || quote.length > 1200) {
        res.status(400).json({
          error: 'Please share between 24 and 1,200 characters describing your coordination experience.',
        });
        return;
      }

      if (!acceptedPublication) {
        res.status(400).json({
          error: 'Please confirm accuracy and coordinator verification consent before submitting.',
        });
        return;
      }

      const reference = `INS-${new Date().getFullYear()}-${crypto.randomInt(10000, 99999)}`;
      const submittedAt = new Date().toISOString();

      const structuredFields: Record<string, string> = {
        'Reference ID': reference,
        'Submitted At': submittedAt,
        'Freelancer Name': freelancerName,
        'Registered Email': email,
        Discipline: discipline,
        Country: country,
        'Coordination Focus': coordinationFocus,
        'Project / Member Reference': projectReference || 'Not provided',
        'Coordination Insight': quote,
      };

      const textBody = Object.entries(structuredFields)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n');

      const emailDelivery = await forwardEmailNotification({
        recipients: [RECRUITER_RECIPIENT_EMAIL, ADMIN_RECIPIENT_EMAIL],
        subject: `Freelancer Insight Pending Verification [${reference}] - ${freelancerName}`,
        replyTo: email,
        senderName: freelancerName,
        textBody,
        structuredFields,
      });

      const store = await ensureStore();
      const record: InsightRecord = {
        id: crypto.randomUUID(),
        reference,
        type: 'insight',
        submittedAt,
        freelancerName,
        email,
        discipline,
        country,
        coordinationFocus,
        ...(projectReference ? { projectReference } : {}),
        quote,
        status: 'pending',
        emailDelivery,
      };

      store.insights.unshift(record);
      await saveStore(store);

      res.status(201).json({
        ok: true,
        reference,
        submittedAt,
      });
    } catch (error) {
      console.error('Failed to process freelancer insight:', error);
      res.status(500).json({ error: 'Unable to submit your insight right now. Please try again.' });
    }
  });

  // Protected Administration Login (Rate-Limited + Constant-Time + Signed Session Token)
  app.post('/api/admin/login', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const ip = getClientIp(req);
    const lockSeconds = getAdminLockRemainingSeconds(ip);
    if (lockSeconds > 0) {
      res.setHeader('Retry-After', String(lockSeconds));
      res.status(429).json({
        error: `Too many failed verification attempts. Desk locked for ${Math.ceil(lockSeconds / 60)} minute(s).`,
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const rawCredential = String(body.email || '').trim();
    const normalizedEmail = rawCredential.toLowerCase();
    const configuredPasscode = process.env.ADMIN_ACCESS_CODE?.trim();

    const emailValid = constantTimeMatches(normalizedEmail, ADMIN_DESK_ACCESS_EMAIL);
    const overrideValid = configuredPasscode
      ? constantTimeMatches(rawCredential, configuredPasscode)
      : false;

    if (!emailValid && !overrideValid) {
      await new Promise((resolve) => setTimeout(resolve, 180));
      const newLockSeconds = recordAdminFailure(ip);
      if (newLockSeconds > 0) {
        res.setHeader('Retry-After', String(newLockSeconds));
        res.status(429).json({
          error: `Maximum verification attempts reached. Desk locked for ${Math.ceil(newLockSeconds / 60)} minute(s).`,
        });
        return;
      }
      res.status(401).json({
        error: 'Valid executive access credential is required.',
      });
      return;
    }

    clearAdminFailures(ip);
    const session = issueAdminSessionToken();
    res.json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  // Protected Administration Logout (Immediate Token Revocation)
  app.post('/api/admin/logout', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store, private');
    const authHeader = String(req.headers.authorization || '').trim();
    if (authHeader.startsWith('Bearer ')) {
      const verified = verifyAdminBearerToken(authHeader.slice(7).trim());
      if (verified) {
        activeAdminSessions.delete(verified.jti);
      }
    }
    res.json({ ok: true });
  });

  // Protected Administration Desk Submissions Retrieval
  app.get('/api/admin/submissions', async (req: Request, res: Response) => {
    if (!verifyAdminSessionRequest(req, res)) return;
    const store = await ensureStore();
    res.json(store);
  });

  // Protected Administration Insight Verification & Publishing Toggle
  app.patch('/api/admin/insights/:id', async (req: Request, res: Response) => {
    if (!verifyAdminSessionRequest(req, res)) return;
    const id = String(req.params.id || '').trim();
    const nextStatusRaw = String((req.body as { status?: unknown })?.status || '').trim();
    if (!['pending', 'verified', 'archived'].includes(nextStatusRaw)) {
      res.status(400).json({ error: 'Invalid verification status.' });
      return;
    }
    const nextStatus = nextStatusRaw as InsightRecord['status'];
    const store = await ensureStore();
    const target = store.insights.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Insight record not found.' });
      return;
    }
    target.status = nextStatus;
    if (nextStatus === 'verified') {
      target.verifiedAt = new Date().toISOString();
    } else if (nextStatus === 'pending') {
      delete target.verifiedAt;
    }
    await saveStore(store);
    res.json({ ok: true, insight: target });
  });

  // Protected Administration File Download / Preview (Decrypted On-Demand in Memory)
  app.get('/api/admin/files/:storedFile', async (req: Request, res: Response) => {
    if (!verifyAdminSessionRequest(req, res)) return;
    const storedFile = path.basename(String(req.params.storedFile || '').trim());
    if (!storedFile || !/^[A-Za-z0-9._-]+$/.test(storedFile)) {
      res.status(400).json({ error: 'Invalid attachment identifier.' });
      return;
    }
    const resolvedPath = path.resolve(UPLOADS_DIR, storedFile);
    if (!resolvedPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid attachment path.' });
      return;
    }
    try {
      const diskBytes = await fs.readFile(resolvedPath);
      const decrypted = decryptVaultBuffer(diskBytes);
      const plainName = storedFile.replace(/\.enc$/, '').toLowerCase();
      let contentType = 'application/octet-stream';
      if (plainName.endsWith('.pdf')) contentType = 'application/pdf';
      else if (plainName.endsWith('.jpg') || plainName.endsWith('.jpeg')) contentType = 'image/jpeg';
      else if (plainName.endsWith('.png')) contentType = 'image/png';
      else if (plainName.endsWith('.webp')) contentType = 'image/webp';
      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Disposition', `inline; filename="${storedFile.replace(/\.enc$/, '')}"`);
      res.setHeader('Content-Length', String(decrypted.length));
      res.send(decrypted);
    } catch {
      res.status(404).json({ error: 'Attachment file not found.' });
    }
  });

  // Protected Administration Project Source Archive Download (.zip)
  app.get('/api/admin/export-project.zip', async (req: Request, res: Response) => {
    if (!verifyAdminSessionRequest(req, res)) return;
    try {
      const entries = await collectProjectExportEntries();
      const zipBuffer = buildZipArchive(entries);
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="averon-workforce-aistudio-build.zip"'
      );
      res.setHeader('Content-Length', String(zipBuffer.length));
      res.setHeader('X-Archive-File-Count', String(entries.length));
      res.send(zipBuffer);
    } catch (error) {
      console.error('Failed to build project export archive:', error);
      res.status(500).json({ error: 'Unable to package project archive right now.' });
    }
  });

  // Explicit JSON 404 for unknown API routes
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  const httpServer = http.createServer(app);
  let viteInstance: { close: () => Promise<void> } | null = null;

  // Serve Vite in dev or built static bundle in production / shared preview
  const distPath = path.resolve(import.meta.dirname, 'dist');
  const distIndexPath = path.join(distPath, 'index.html');
  const isProd =
    process.env.NODE_ENV === 'production' ||
    (process.env.NODE_ENV !== 'development' && fsSync.existsSync(distIndexPath));

  if (!isProd) {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vitePromise = import('vite').then(({ createServer: createViteServer }) =>
      createViteServer({
        server: {
          middlewareMode: true,
          hmr: disableHmr ? false : { server: httpServer },
          ...(disableHmr ? { ws: false, watch: null } : {}),
        },
        appType: 'spa',
      })
    );

    vitePromise
      .then((vite) => {
        viteInstance = vite;
      })
      .catch((err) => {
        console.error('Failed to initialize Vite dev middleware:', err);
      });

    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndexPath);
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: express.NextFunction) => {
    console.error('Unhandled request error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error.' });
    }
  });

  httpServer.on('error', (err) => {
    console.error('HTTP server error:', err);
    process.exit(1);
  });

  httpServer.listen(PORT, HOST, () => {
    console.log(`Averon Workforce server ready at http://localhost:${PORT}/ (bound to ${HOST}:${PORT})`);
  });

  const shutdown = () => {
    httpServer.close(() => {
      if (viteInstance) {
        viteInstance.close().finally(() => process.exit(0));
      } else {
        process.exit(0);
      }
    });
    setTimeout(() => process.exit(0), 2000).unref();
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

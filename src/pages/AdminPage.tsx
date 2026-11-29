import React, { useState } from 'react';
import { PageId } from '../types';
import { AISTUDIO_REBUILD_PROMPT } from '../data/aistudioBlueprint';
import {
  Lock,
  Download,
  RefreshCw,
  Mail,
  FileText,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Search,
  Image as ImageIcon,
  X,
  ShieldCheck,
  Archive,
  Eye,
  EyeOff,
  Copy,
  Check,
  FolderArchive,
} from 'lucide-react';

interface AdminPageProps {
  onNavigate: (page: PageId) => void;
}

interface StoredAttachmentMeta {
  fileName: string;
  storedFile: string;
  mimeType: string;
  sizeBytes: number;
}

interface ApplicationEntry {
  id: string;
  reference: string;
  submittedAt: string;
  fullName: string;
  email: string;
  country: string;
  primaryDiscipline: string;
  yearsExperience: string;
  areasOfInterest: string[];
  portfolioOrCvLink: string;
  cvAttachment?: StoredAttachmentMeta;
  passportPhotoAttachment?: StoredAttachmentMeta;
  introduction: string;
  emailDelivery?: { status: string; channel: string; detail?: string };
}

interface InquiryEntry {
  id: string;
  reference: string;
  submittedAt: string;
  name: string;
  email: string;
  department: string;
  subject: string;
  message: string;
  emailDelivery?: { status: string; channel: string; detail?: string };
}

interface AdminInsightEntry {
  id: string;
  reference: string;
  submittedAt: string;
  verifiedAt?: string;
  freelancerName: string;
  email: string;
  discipline: string;
  country: string;
  coordinationFocus: string;
  projectReference?: string;
  quote: string;
  status: 'pending' | 'verified' | 'archived';
  emailDelivery?: { status: string; channel: string; detail?: string };
}

function getSafeExternalUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const [accessEmail, setAccessEmail] = useState('');
  const [showCredential, setShowCredential] = useState(false);
  const [sessionToken, setSessionToken] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState<'applications' | 'inquiries' | 'insights' | 'export'>('applications');
  const [searchQuery, setSearchQuery] = useState('');
  const [applications, setApplications] = useState<ApplicationEntry[]>([]);
  const [inquiries, setInquiries] = useState<InquiryEntry[]>([]);
  const [insights, setInsights] = useState<AdminInsightEntry[]>([]);
  const [updatingInsightId, setUpdatingInsightId] = useState<string | null>(null);
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const [zipStatus, setZipStatus] = useState('');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [previewAttachment, setPreviewAttachment] = useState<{
    title: string;
    fileName: string;
    mimeType: string;
    blobUrl: string;
  } | null>(null);

  const lockDeskSession = async (reason?: string) => {
    const tokenToRevoke = sessionToken;
    setIsAuthenticated(false);
    setSessionToken('');
    setAccessEmail('');
    setShowCredential(false);
    setZipStatus('');
    setCopiedPrompt(false);
    setApplications([]);
    setInquiries([]);
    setInsights([]);
    if (previewAttachment?.blobUrl) {
      URL.revokeObjectURL(previewAttachment.blobUrl);
      setPreviewAttachment(null);
    }
    if (reason) {
      setErrorMsg(reason);
    }
    if (tokenToRevoke) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${tokenToRevoke}` },
        });
      } catch {
        // Ignore network errors during logout cleanup
      }
    }
  };

  const openOrDownloadAttachment = async (
    attachment: StoredAttachmentMeta,
    mode: 'preview' | 'download',
    title: string
  ) => {
    try {
      const response = await fetch(`/api/admin/files/${encodeURIComponent(attachment.storedFile)}`, {
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      if (response.status === 401) {
        await lockDeskSession('Your executive session expired. Please verify again.');
        return;
      }
      if (!response.ok) {
        setErrorMsg('Unable to retrieve decrypted attachment file.');
        return;
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      if (mode === 'download') {
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = attachment.fileName;
        link.click();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
        return;
      }
      if (previewAttachment?.blobUrl) {
        URL.revokeObjectURL(previewAttachment.blobUrl);
      }
      setPreviewAttachment({
        title,
        fileName: attachment.fileName,
        mimeType: attachment.mimeType,
        blobUrl,
      });
    } catch {
      setErrorMsg('Network error while retrieving attachment file.');
    }
  };

  const fetchSubmissions = async (tokenOverride?: string) => {
    const activeToken = tokenOverride || sessionToken;
    if (!activeToken) return;
    setIsLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/admin/submissions', {
        headers: {
          Authorization: `Bearer ${activeToken}`,
        },
      });
      const data = (await response.json()) as {
        applications?: ApplicationEntry[];
        inquiries?: InquiryEntry[];
        insights?: AdminInsightEntry[];
        error?: string;
      };
      if (response.status === 401) {
        await lockDeskSession(data.error || 'Executive session expired. Please verify again.');
        return;
      }
      if (!response.ok) {
        setErrorMsg(data.error || 'Access could not be verified.');
        return;
      }
      setApplications(Array.isArray(data.applications) ? data.applications : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      setInsights(Array.isArray(data.insights) ? data.insights : []);
      setIsAuthenticated(true);
    } catch {
      setErrorMsg('Unable to connect to the submission desk.');
    } finally {
      setIsLoading(false);
    }
  };

  const updateInsightStatus = async (
    id: string,
    status: 'pending' | 'verified' | 'archived'
  ) => {
    setUpdatingInsightId(id);
    setErrorMsg('');
    try {
      const response = await fetch(`/api/admin/insights/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({ status }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        insight?: AdminInsightEntry;
        error?: string;
      };
      if (response.status === 401) {
        await lockDeskSession(result.error || 'Executive session expired.');
        return;
      }
      if (!response.ok || !result.insight) {
        setErrorMsg(result.error || 'Unable to update insight verification status.');
        return;
      }
      setInsights((prev) =>
        prev.map((item) => (item.id === id ? result.insight! : item))
      );
    } catch {
      setErrorMsg('Network error while updating insight status.');
    } finally {
      setUpdatingInsightId(null);
    }
  };

  const downloadProjectZip = async () => {
    setIsDownloadingZip(true);
    setZipStatus('');
    setErrorMsg('');
    try {
      const response = await fetch('/api/admin/export-project.zip', {
        headers: {
          Authorization: `Bearer ${sessionToken}`,
        },
      });
      if (response.status === 401) {
        await lockDeskSession('Executive session expired. Please verify again.');
        return;
      }
      if (!response.ok) {
        const errPayload = (await response.json().catch(() => ({}))) as { error?: string };
        setErrorMsg(errPayload.error || 'Unable to generate project archive.');
        return;
      }
      const fileCount = response.headers.get('X-Archive-File-Count');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'averon-workforce-aistudio-build.zip';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      const mb = (blob.size / (1024 * 1024)).toFixed(2);
      setZipStatus(
        fileCount
          ? `Downloaded averon-workforce-aistudio-build.zip (${fileCount} files · ${mb} MB)`
          : `Downloaded averon-workforce-aistudio-build.zip (${mb} MB)`
      );
    } catch {
      setErrorMsg('Network error while downloading project archive.');
    } finally {
      setIsDownloadingZip(false);
    }
  };

  const copyRebuildPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AISTUDIO_REBUILD_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2500);
    } catch {
      setErrorMsg('Clipboard access was denied. You can select and copy the text manually below.');
    }
  };

  const downloadBlueprintText = () => {
    const blob = new Blob([AISTUDIO_REBUILD_PROMPT], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'averon-workforce-aistudio-prompt.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessEmail.trim()) {
      setErrorMsg('Please enter your executive administration access email.');
      return;
    }
    setIsLoading(true);
    setErrorMsg('');
    try {
      const loginRes = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: accessEmail.trim(),
        }),
      });
      const loginJson = (await loginRes.json()) as {
        ok?: boolean;
        token?: string;
        expiresAt?: number;
        error?: string;
      };
      if (!loginRes.ok || !loginJson.token) {
        setErrorMsg(loginJson.error || 'Executive access could not be verified.');
        setIsLoading(false);
        return;
      }
      setSessionToken(loginJson.token);
      setAccessEmail('');
      setShowCredential(false);
      await fetchSubmissions(loginJson.token);
    } catch {
      setErrorMsg('Unable to reach the authentication server.');
      setIsLoading(false);
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredApplications = applications.filter((a) => {
    if (!q) return true;
    return (
      a.fullName.toLowerCase().includes(q) ||
      a.email.toLowerCase().includes(q) ||
      a.reference.toLowerCase().includes(q) ||
      a.country.toLowerCase().includes(q) ||
      a.primaryDiscipline.toLowerCase().includes(q)
    );
  });

  const filteredInquiries = inquiries.filter((inq) => {
    if (!q) return true;
    return (
      inq.name.toLowerCase().includes(q) ||
      inq.email.toLowerCase().includes(q) ||
      inq.reference.toLowerCase().includes(q) ||
      inq.subject.toLowerCase().includes(q) ||
      inq.department.toLowerCase().includes(q)
    );
  });

  const filteredInsights = insights.filter((ins) => {
    if (!q) return true;
    return (
      ins.freelancerName.toLowerCase().includes(q) ||
      ins.email.toLowerCase().includes(q) ||
      ins.reference.toLowerCase().includes(q) ||
      ins.discipline.toLowerCase().includes(q) ||
      ins.country.toLowerCase().includes(q) ||
      ins.coordinationFocus.toLowerCase().includes(q) ||
      ins.quote.toLowerCase().includes(q)
    );
  });

  const downloadCsv = () => {
    const rows =
      activeTab === 'applications'
        ? [
            [
              'Reference',
              'Submitted At',
              'Full Name',
              'Email',
              'Country',
              'Discipline',
              'Experience',
              'Interests',
              'Portfolio Link',
              'CV PDF',
              'Passport Photo',
              'Email Delivery',
              'Introduction',
            ],
            ...filteredApplications.map((a) => [
              a.reference,
              a.submittedAt,
              a.fullName,
              a.email,
              a.country,
              a.primaryDiscipline,
              a.yearsExperience,
              a.areasOfInterest.join('; '),
              a.portfolioOrCvLink,
              a.cvAttachment?.fileName || 'None',
              a.passportPhotoAttachment?.fileName || 'None',
              a.emailDelivery?.status || 'archived',
              a.introduction.replace(/\s+/g, ' '),
            ]),
          ]
        : activeTab === 'inquiries'
          ? [
              ['Reference', 'Submitted At', 'Name', 'Email', 'Department', 'Subject', 'Email Delivery', 'Message'],
              ...filteredInquiries.map((item) => [
                item.reference,
                item.submittedAt,
                item.name,
                item.email,
                item.department,
                item.subject,
                item.emailDelivery?.status || 'archived',
                item.message.replace(/\s+/g, ' '),
              ]),
            ]
          : [
              [
                'Reference',
                'Submitted At',
                'Verified At',
                'Status',
                'Freelancer Name',
                'Email',
                'Discipline',
                'Country',
                'Coordination Focus',
                'Project Reference',
                'Insight Quote',
              ],
              ...filteredInsights.map((ins) => [
                ins.reference,
                ins.submittedAt,
                ins.verifiedAt || '',
                ins.status,
                ins.freelancerName,
                ins.email,
                ins.discipline,
                ins.country,
                ins.coordinationFocus,
                ins.projectReference || '',
                ins.quote.replace(/\s+/g, ' '),
              ]),
            ];

    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `averon-${activeTab}-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-12 py-14">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-8">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Corporate Administration
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#071426] tracking-tight">
            Submissions & Review Desk
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Review incoming freelance membership applications and corporate inquiries archived on the server, verify email forwarding records, or export submissions to CSV.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!isAuthenticated ? (
          <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#071426] text-sky-400 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#071426]">Administrator Verification</h2>
                <p className="text-xs text-slate-500">
                  Restricted to authorized Averon Workforce Inc. administrators
                </p>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={(e) => void handleAuthSubmit(e)} className="space-y-4">
              <div>
                <label htmlFor="admin-access-input" className="block text-xs font-semibold text-slate-700 mb-2">
                  Executive Access Email *
                </label>
                <div className="relative">
                  <input
                    id="admin-access-input"
                    type={showCredential ? 'text' : 'password'}
                    autoComplete="off"
                    required
                    value={accessEmail}
                    onChange={(e) => setAccessEmail(e.target.value)}
                    placeholder="Enter authorized executive access email"
                    className="w-full pl-4 pr-11 py-3 text-sm rounded-xl border border-slate-300 bg-[#F6F8FC] focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCredential((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#071426] rounded-lg transition-colors"
                    aria-label={showCredential ? 'Hide access credential' : 'Show access credential'}
                  >
                    {showCredential ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-3 text-sm font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors disabled:opacity-60"
              >
                {isLoading ? 'Verifying...' : 'Open Submissions Desk'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setActiveTab('applications')}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                    activeTab === 'applications'
                      ? 'bg-[#071426] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span className="tabular-nums">Applications ({applications.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('inquiries')}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                    activeTab === 'inquiries'
                      ? 'bg-[#071426] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span className="tabular-nums">Inquiries ({inquiries.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('insights')}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                    activeTab === 'insights'
                      ? 'bg-[#071426] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span className="tabular-nums">Insights ({insights.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('export')}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                    activeTab === 'export'
                      ? 'bg-[#071426] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <FolderArchive className="w-3.5 h-3.5" />
                  <span>Export Build</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {activeTab !== 'export' && (
                  <>
                    <div className="relative flex-1 sm:flex-none sm:w-64">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter by name, email, ref..."
                        className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-300 bg-[#F6F8FC] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                      />
                    </div>
                    <button
                      onClick={() => void fetchSubmissions()}
                      className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Refresh</span>
                    </button>
                    <button
                      onClick={downloadCsv}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CSV</span>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => void lockDeskSession()}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Lock Desk</span>
                </button>
              </div>
            </div>

            {activeTab === 'applications' ? (
              filteredApplications.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-sm text-slate-500">
                  {applications.length === 0
                    ? 'No freelance applications have been recorded yet.'
                    : 'No applications match your current filter.'}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredApplications.map((app) => {
                    const safePortfolioUrl = getSafeExternalUrl(app.portfolioOrCvLink || '');
                    return (
                      <div key={app.id} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                          <div>
                            <div className="text-xs font-mono tabular-nums text-[#0284C7] font-semibold">
                              {app.reference} · {new Date(app.submittedAt).toLocaleString()}
                            </div>
                            <h3 className="text-lg font-bold text-[#071426] mt-1">{app.fullName}</h3>
                            <div className="text-xs text-slate-600 mt-0.5">
                              {app.email} · {app.country} · {app.primaryDiscipline} ({app.yearsExperience})
                            </div>
                          </div>
                          <div className="text-right space-y-0.5">
                            <div className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>
                                {app.emailDelivery?.status === 'delivered'
                                  ? `Delivered (${app.emailDelivery.channel})`
                                  : app.emailDelivery?.status === 'queued'
                                    ? `Queued (${app.emailDelivery.channel})`
                                    : 'Saved on Server'}
                              </span>
                            </div>
                            {app.emailDelivery?.detail && (
                              <div className="text-[11px] text-slate-500 max-w-xs">
                                {app.emailDelivery.detail}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                          {app.introduction}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs text-slate-500">
                          <div>
                            <span className="font-semibold text-slate-700">Interests: </span>
                            {app.areasOfInterest.join(', ') || 'None specified'}
                          </div>
                          <div className="flex flex-wrap items-center gap-4">
                            {app.cvAttachment && (
                              <button
                                type="button"
                                onClick={() =>
                                  void openOrDownloadAttachment(
                                    app.cvAttachment!,
                                    'download',
                                    `${app.fullName} — CV (PDF)`
                                  )
                                }
                                className="inline-flex items-center gap-1.5 text-[#071426] font-semibold hover:text-[#0284C7] transition-colors"
                              >
                                <FileText className="w-3.5 h-3.5 text-[#0284C7]" />
                                <span>Download CV (PDF)</span>
                              </button>
                            )}
                            {app.passportPhotoAttachment && (
                              <button
                                type="button"
                                onClick={() =>
                                  void openOrDownloadAttachment(
                                    app.passportPhotoAttachment!,
                                    'preview',
                                    `${app.fullName} — Passport Photo`
                                  )
                                }
                                className="inline-flex items-center gap-1.5 text-[#071426] font-semibold hover:text-[#0284C7] transition-colors"
                              >
                                <ImageIcon className="w-3.5 h-3.5 text-[#0284C7]" />
                                <span>View Passport Photo</span>
                              </button>
                            )}
                            {safePortfolioUrl && (
                              <a
                                href={safePortfolioUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-slate-700 font-semibold hover:text-[#0284C7]"
                              >
                                <span>Portfolio Link</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <a
                              href={`mailto:${app.email}?subject=Averon%20Workforce%20Application%20${encodeURIComponent(app.reference)}`}
                              className="inline-flex items-center gap-1 text-[#0284C7] font-semibold hover:underline"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>Reply to Applicant</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            ) : activeTab === 'inquiries' ? (
              filteredInquiries.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-sm text-slate-500">
                  {inquiries.length === 0
                    ? 'No contact inquiries have been recorded yet.'
                    : 'No inquiries match your current filter.'}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredInquiries.map((inq) => (
                    <div key={inq.id} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-3">
                        <div>
                          <div className="text-xs font-mono tabular-nums text-[#0284C7] font-semibold">
                            {inq.reference} · {inq.department} · {new Date(inq.submittedAt).toLocaleString()}
                          </div>
                          <h3 className="text-lg font-bold text-[#071426] mt-1">{inq.subject}</h3>
                          <div className="text-xs text-slate-600 mt-0.5">
                            From: {inq.name} ({inq.email})
                          </div>
                        </div>
                        <a
                          href={`mailto:${inq.email}?subject=Re:%20${encodeURIComponent(inq.subject)}`}
                          className="text-xs font-semibold text-[#0284C7] hover:underline inline-flex items-center gap-1"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Reply</span>
                        </a>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )
            ) : activeTab === 'insights' ? (
              filteredInsights.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-sm text-slate-500">
                  {insights.length === 0
                    ? 'No freelancer coordination insights have been submitted yet.'
                    : 'No insights match your current filter.'}
                </div>
            ) : (
              <div className="space-y-4">
                {filteredInsights.map((ins) => {
                  const isUpdating = updatingInsightId === ins.id;
                  return (
                    <div key={ins.id} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                        <div>
                          <div className="text-xs font-mono tabular-nums text-[#0284C7] font-semibold">
                            {ins.reference} · {ins.coordinationFocus} · {new Date(ins.submittedAt).toLocaleString()}
                          </div>
                          <h3 className="text-lg font-bold text-[#071426] mt-1">{ins.freelancerName}</h3>
                          <div className="text-xs text-slate-600 mt-0.5">
                            {ins.email} · {ins.discipline} · {ins.country}
                            {ins.projectReference ? ` · Ref: ${ins.projectReference}` : ''}
                          </div>
                        </div>
                        <div className="text-xs font-semibold inline-flex items-center gap-1.5">
                          <ShieldCheck
                            className={`w-4 h-4 ${
                              ins.status === 'verified'
                                ? 'text-emerald-700'
                                : ins.status === 'archived'
                                  ? 'text-slate-400'
                                  : 'text-[#0284C7]'
                            }`}
                          />
                          <span
                            className={
                              ins.status === 'verified'
                                ? 'text-emerald-700'
                                : ins.status === 'archived'
                                  ? 'text-slate-500'
                                  : 'text-[#0284C7]'
                            }
                          >
                            {ins.status === 'verified'
                              ? 'Verified & Published'
                              : ins.status === 'archived'
                                ? 'Archived'
                                : 'Pending Coordinator Verification'}
                          </span>
                        </div>
                      </div>

                      <blockquote className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                        “{ins.quote}”
                      </blockquote>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                        <a
                          href={`mailto:${ins.email}?subject=Averon%20Insight%20Verification%20${encodeURIComponent(ins.reference)}`}
                          className="inline-flex items-center gap-1 text-[#0284C7] font-semibold hover:underline"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Contact Freelancer</span>
                        </a>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {ins.status !== 'verified' && (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => void updateInsightStatus(ins.id, 'verified')}
                              className="px-4 py-2 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-lg inline-flex items-center gap-1.5 transition-colors disabled:opacity-60 whitespace-nowrap"
                            >
                              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                              <span>Verify & Publish</span>
                            </button>
                          )}
                          {ins.status === 'verified' && (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => void updateInsightStatus(ins.id, 'pending')}
                              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-60 whitespace-nowrap"
                            >
                              Return to Pending
                            </button>
                          )}
                          {ins.status !== 'archived' && (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => void updateInsightStatus(ins.id, 'archived')}
                              className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-300 rounded-lg inline-flex items-center gap-1.5 transition-colors disabled:opacity-60 whitespace-nowrap"
                            >
                              <Archive className="w-3.5 h-3.5" />
                              <span>Archive</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              )
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-5 bg-[#071426] text-white rounded-2xl border border-white/10 p-7 sm:p-8 space-y-5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="w-11 h-11 rounded-xl bg-white/10 text-sky-400 flex items-center justify-center">
                        <FolderArchive className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-semibold tracking-[0.12em] text-sky-400">
                        Complete Source Archive
                      </div>
                      <h2 className="text-xl font-bold text-white">
                        Download Entire AI Studio Build (.zip)
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Packages your complete TypeScript frontend, Tailwind v4 theme, Express server, metadata, all local photography, and Averon crests into one ready-to-import archive (excluding temporary submission records).
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <button
                        type="button"
                        disabled={isDownloadingZip}
                        onClick={() => void downloadProjectZip()}
                        className="w-full px-5 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
                      >
                        <Download className="w-4 h-4" />
                        <span>
                          {isDownloadingZip
                            ? 'Packaging Project Archive...'
                            : 'Download Website Archive (.zip)'}
                        </span>
                      </button>
                      {zipStatus && (
                        <div className="text-xs text-emerald-300 font-medium flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{zipStatus}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                      <div>
                        <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
                          One-Click Copy Blueprint
                        </div>
                        <h2 className="text-xl font-bold text-[#071426] mt-0.5">
                          AI Studio Build Specification
                        </h2>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void copyRebuildPrompt()}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          {copiedPrompt ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Copied Prompt</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>One-Click Copy</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={downloadBlueprintText}
                          className="px-4 py-2 text-xs font-semibold text-[#071426] bg-[#F6F8FC] hover:bg-slate-200 border border-slate-300 rounded-xl inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download .txt</span>
                        </button>
                      </div>
                    </div>

                    <pre className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 text-xs text-slate-700 font-mono whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                      {AISTUDIO_REBUILD_PROMPT}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="bg-[#071426] text-white py-14 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-xl font-bold text-white">Return to Public Site</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Navigate back to corporate home or review the freelance membership intake workflow.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('home')}
              className="px-5 py-2.5 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap"
            >
              Corporate Home
            </button>
            <button
              onClick={() => onNavigate('join')}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap"
            >
              Application Form
            </button>
          </div>
        </div>
      </section>
      {previewAttachment && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => {
            URL.revokeObjectURL(previewAttachment.blobUrl);
            setPreviewAttachment(null);
          }}
          className="fixed inset-0 z-50 bg-[#040B16]/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#071426] truncate">{previewAttachment.title}</h3>
                <p className="text-[11px] text-slate-500 truncate">{previewAttachment.fileName}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(previewAttachment.blobUrl);
                  setPreviewAttachment(null);
                }}
                className="p-1.5 text-slate-400 hover:text-[#071426] rounded-lg"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F6F8FC] flex items-center justify-center max-h-96">
              <img
                src={previewAttachment.blobUrl}
                alt={previewAttachment.title}
                className="max-h-96 w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <a
                href={previewAttachment.blobUrl}
                download={previewAttachment.fileName}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Photo</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

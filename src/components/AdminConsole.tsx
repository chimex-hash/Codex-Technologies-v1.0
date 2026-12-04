import React, { useState, useMemo, useEffect } from 'react';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { AdminSession } from './AdminAuthModal';
import {
  ClientInquiry,
  InquiryStatus
} from '../types';
import {
  X,
  Search,
  Mail,
  Copy,
  Check,
  Trash2,
  Archive,
  Download,
  ArrowLeft,
  CreditCard,
  Briefcase,
  Clock,
  CheckCircle2,
  FileText,
  Building2,
  LogOut
} from 'lucide-react';

interface AdminConsoleProps {
  inquiries: ClientInquiry[];
  onUpdateInquiries: (inquiries: ClientInquiry[]) => void;
  onClose: () => void;
  session: AdminSession;
  onSignOut: () => void;
}

export const AdminConsole: React.FC<AdminConsoleProps> = ({
  inquiries,
  onUpdateInquiries,
  onClose,
  session,
  onSignOut
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(
    inquiries.length > 0 ? inquiries[0].id : null
  );
  const [filterStatus, setFilterStatus] = useState<InquiryStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState('');

  // Sync inquiries from authenticated channel (Firestore for Gmail, Express Bearer API for Password)
  useEffect(() => {
    if (session.method === 'gmail') {
      const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          if (snapshot.empty) return;
          const firestoreItems: ClientInquiry[] = snapshot.docs.map((docSnap) => {
            const d = docSnap.data();
            const createdIso =
              d.createdAt instanceof Timestamp
                ? d.createdAt.toDate().toISOString()
                : typeof d.createdAt === 'string'
                ? d.createdAt
                : new Date().toISOString();
            return {
              id: typeof d.referenceId === 'string' ? d.referenceId : docSnap.id,
              createdAt: createdIso,
              name: String(d.name || ''),
              email: String(d.email || ''),
              company: typeof d.company === 'string' ? d.company : '',
              serviceType: String(d.serviceType || ''),
              budget: String(d.budget || ''),
              timeline: String(d.timeline || ''),
              message: String(d.message || ''),
              status: (d.status as InquiryStatus) || 'new',
              internalNotes: typeof d.internalNotes === 'string' ? d.internalNotes : ''
            };
          });
          const firestoreIds = new Set(firestoreItems.map((i) => i.id));
          const merged = [...firestoreItems, ...inquiries.filter((i) => !firestoreIds.has(i.id))];
          onUpdateInquiries(merged);
        },
        (err) => {
          try {
            handleFirestoreError(err, OperationType.LIST, 'inquiries');
          } catch (wrapped) {
            console.error(wrapped);
          }
        }
      );
      return () => unsubscribe();
    } else {
      let cancelled = false;
      fetch('/api/inquiries', {
        headers: {
          Authorization: `Bearer ${session.token}`
        }
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled && Array.isArray(data?.inquiries)) {
            onUpdateInquiries(data.inquiries);
            if (data.inquiries.length > 0 && !selectedId) {
              setSelectedId(data.inquiries[0].id);
            }
          }
        })
        .catch((err) => console.error('Failed to fetch server inquiries:', err));
      return () => {
        cancelled = true;
      };
    }
  }, [session]);

  // Selected inquiry
  const selectedInquiry = useMemo(() => {
    return inquiries.find((item) => item.id === selectedId) || null;
  }, [inquiries, selectedId]);

  // Sync notes draft when selection changes
  React.useEffect(() => {
    if (selectedInquiry) {
      setNotesDraft(selectedInquiry.internalNotes || '');
      setEditingNotes(false);
    }
  }, [selectedInquiry?.id]);

  // Filtered inquiries
  const filteredInquiries = useMemo(() => {
    return inquiries.filter((item) => {
      const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.company && item.company.toLowerCase().includes(q)) ||
        item.serviceType.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);

      return matchesStatus && matchesQuery;
    });
  }, [inquiries, filterStatus, searchQuery]);

  // Counts
  const newCount = inquiries.filter((i) => i.status === 'new').length;
  const inReviewCount = inquiries.filter((i) => i.status === 'in_review').length;
  const respondedCount = inquiries.filter((i) => i.status === 'responded').length;
  const archivedCount = inquiries.filter((i) => i.status === 'archived').length;

  const handleStatusChange = async (id: string, newStatus: InquiryStatus) => {
    const updated = inquiries.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item
    );
    onUpdateInquiries(updated);

    if (session.method === 'gmail') {
      try {
        await updateDoc(doc(db, 'inquiries', id), {
          status: newStatus,
          updatedAt: serverTimestamp()
        });
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
        } catch (wrapped) {
          console.error(wrapped);
        }
      }
    } else {
      fetch(`/api/inquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`
        },
        body: JSON.stringify({ status: newStatus })
      }).catch((err) => console.error('Failed to update status:', err));
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    const id = selectedInquiry.id;
    const updated = inquiries.map((item) =>
      item.id === id ? { ...item, internalNotes: notesDraft } : item
    );
    onUpdateInquiries(updated);
    setEditingNotes(false);

    if (session.method === 'gmail') {
      try {
        await updateDoc(doc(db, 'inquiries', id), {
          internalNotes: notesDraft,
          updatedAt: serverTimestamp()
        });
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
        } catch (wrapped) {
          console.error(wrapped);
        }
      }
    } else {
      fetch(`/api/inquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`
        },
        body: JSON.stringify({ internalNotes: notesDraft })
      }).catch((err) => console.error('Failed to save notes:', err));
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this client inquiry?')) {
      const updated = inquiries.filter((item) => item.id !== id);
      onUpdateInquiries(updated);
      if (selectedId === id) {
        setSelectedId(updated.length > 0 ? updated[0].id : null);
      }

      if (session.method === 'gmail') {
        try {
          await deleteDoc(doc(db, 'inquiries', id));
        } catch (err) {
          try {
            handleFirestoreError(err, OperationType.DELETE, `inquiries/${id}`);
          } catch (wrapped) {
            console.error(wrapped);
          }
        }
      } else {
        fetch(`/api/inquiries/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${session.token}`
          }
        }).catch((err) => console.error('Failed to delete inquiry:', err));
      }
    }
  };

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Date', 'Name', 'Email', 'Company', 'Service', 'Budget', 'Timeline', 'Status', 'Message'];
    const rows = inquiries.map((i) => [
      i.id,
      new Date(i.createdAt).toLocaleString(),
      `"${i.name.replace(/"/g, '""')}"`,
      i.email,
      `"${(i.company || '').replace(/"/g, '""')}"`,
      `"${i.serviceType.replace(/"/g, '""')}"`,
      `"${i.budget.replace(/"/g, '""')}"`,
      `"${i.timeline.replace(/"/g, '""')}"`,
      i.status,
      `"${i.message.replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `codex_client_inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatRelativeTime = (isoString: string) => {
    const diffMs = Date.now() - new Date(isoString).getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return new Date(isoString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getStatusBadge = (status: InquiryStatus) => {
    switch (status) {
      case 'new':
        return {
          label: 'New Request',
          bg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          dot: 'bg-blue-400'
        };
      case 'in_review':
        return {
          label: 'In Review',
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          dot: 'bg-amber-400'
        };
      case 'responded':
        return {
          label: 'Responded',
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          dot: 'bg-emerald-400'
        };
      case 'archived':
        return {
          label: 'Archived',
          bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
          dot: 'bg-slate-400'
        };
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-100 dark:bg-[#070b12] text-slate-800 dark:text-slate-200 flex flex-col overflow-hidden animate-in fade-in duration-200">
      {/* Top Bar */}
      <header className="h-16 px-4 sm:px-6 bg-white dark:bg-[#0a0f19] border-b border-slate-200 dark:border-white/[0.08] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Website</span>
          </button>

          <div className="h-4 w-px bg-slate-200 dark:bg-white/10 hidden sm:block" />

          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-slate-900 dark:text-white text-base">
              Client Inquiries Console
            </span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 hidden md:inline">
              · {inquiries.length} total
            </span>
            {newCount > 0 && (
              <span className="px-2 py-0.5 text-[11px] font-mono font-medium rounded bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                {newCount} new
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            disabled={inquiries.length === 0}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-40"
            title="Export all client inquiries as CSV"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors cursor-pointer"
            title="Lock Admin Portal"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lock Portal</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close Admin Console"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Two-Column Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Sidebar: Filter & List */}
        <aside className="w-full md:w-[380px] lg:w-[420px] bg-slate-50 dark:bg-[#090d15] border-r border-slate-200 dark:border-white/[0.08] flex flex-col shrink-0 h-1/2 md:h-full">
          {/* Search & Status Filters */}
          <div className="p-3 border-b border-slate-200 dark:border-white/[0.08] space-y-2.5 bg-white dark:bg-[#0b101c]">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by name, email, company, service..."
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white p-0.5 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Segmented Filter Buttons */}
            <div className="flex items-center gap-1 overflow-x-auto text-xs pb-0.5">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  filterStatus === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-200/60 dark:bg-slate-900/60'
                }`}
              >
                All ({inquiries.length})
              </button>
              <button
                onClick={() => setFilterStatus('new')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  filterStatus === 'new'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-200/60 dark:bg-slate-900/60'
                }`}
              >
                New ({newCount})
              </button>
              <button
                onClick={() => setFilterStatus('in_review')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  filterStatus === 'in_review'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-200/60 dark:bg-slate-900/60'
                }`}
              >
                Review ({inReviewCount})
              </button>
              <button
                onClick={() => setFilterStatus('responded')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  filterStatus === 'responded'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-200/60 dark:bg-slate-900/60'
                }`}
              >
                Done ({respondedCount})
              </button>
              {archivedCount > 0 && (
                <button
                  onClick={() => setFilterStatus('archived')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    filterStatus === 'archived'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-200/60 dark:bg-slate-900/60'
                  }`}
                >
                  Archived ({archivedCount})
                </button>
              )}
            </div>
          </div>

          {/* Inquiries Scrollable List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-200/60 dark:divide-white/[0.04]">
            {filteredInquiries.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No client inquiries found matching the current filter.
              </div>
            ) : (
              filteredInquiries.map((item) => {
                const isSelected = selectedId === item.id;
                const badge = getStatusBadge(item.status);

                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left p-3.5 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-blue-100/60 dark:bg-blue-950/30 border-l-2 border-blue-500'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-900/40 border-l-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[190px]">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                        {formatRelativeTime(item.createdAt)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      {item.company ? (
                        <span className="text-slate-700 dark:text-slate-300 truncate max-w-[150px]">
                          {item.company}
                        </span>
                      ) : (
                        <span className="text-slate-500 dark:text-slate-400 truncate max-w-[150px]">
                          {item.email}
                        </span>
                      )}
                      <span>·</span>
                      <span className="text-blue-600 dark:text-blue-400 text-[11px] truncate">
                        {item.serviceType}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 leading-relaxed">
                      {item.message}
                    </p>

                    <div className="flex items-center justify-between text-[11px] pt-1 mt-0.5">
                      <span className="font-mono text-slate-500 dark:text-slate-400">{item.id}</span>
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-medium ${badge.bg}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                        <span>{badge.label}</span>
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Panel: Detail View */}
        <section className="flex-1 bg-white dark:bg-[#070b12] overflow-y-auto flex flex-col h-1/2 md:h-full">
          {selectedInquiry ? (
            <div className="max-w-4xl w-full mx-auto p-4 sm:p-8 space-y-6">
              {/* Header Card */}
              <div className="p-5 sm:p-6 rounded-xl bg-slate-50 dark:bg-[#0d1320] border border-slate-200 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
                    <span>Inquiry Reference: {selectedInquiry.id}</span>
                    <span>·</span>
                    <span>{new Date(selectedInquiry.createdAt).toLocaleString()}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {selectedInquiry.name}
                  </h2>
                  {selectedInquiry.company && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 mt-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{selectedInquiry.company}</span>
                    </div>
                  )}
                </div>

                {/* Status Selector */}
                <div className="flex flex-col sm:items-end gap-2">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                    Request Status
                  </div>
                  <select
                    value={selectedInquiry.status}
                    onChange={(e) =>
                      handleStatusChange(
                        selectedInquiry.id,
                        e.target.value as InquiryStatus
                      )
                    }
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/[0.1] text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value="new">● New Request</option>
                    <option value="in_review">● In Review</option>
                    <option value="responded">● Responded / Quoted</option>
                    <option value="archived">● Archived</option>
                  </select>
                </div>
              </div>

              {/* Quick Contact & Scope Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-lg bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-white/[0.06]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1">
                    <Briefcase className="w-3 h-3 text-blue-500 dark:text-blue-400" />
                    <span>Service Domain</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {selectedInquiry.serviceType}
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-white/[0.06]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1">
                    <CreditCard className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
                    <span>Target Budget</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white font-mono">
                    {selectedInquiry.budget}
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-white/[0.06]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-amber-500 dark:text-amber-400" />
                    <span>Timeline Target</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {selectedInquiry.timeline}
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-white/[0.06] flex flex-col justify-between">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1">
                    <Mail className="w-3 h-3 text-purple-500 dark:text-purple-400" />
                    <span>Client Email</span>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-mono text-slate-800 dark:text-slate-200 truncate">
                      {selectedInquiry.email}
                    </span>
                    <button
                      onClick={() => handleCopyEmail(selectedInquiry.email)}
                      className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
                      title="Copy email to clipboard"
                    >
                      {copiedEmail ? (
                        <Check className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Client Message / Requirements */}
              <div className="p-5 sm:p-6 rounded-xl bg-slate-50 dark:bg-[#0d1320] border border-slate-200 dark:border-white/[0.08] space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                  <span>Project Overview &amp; Specifications</span>
                </div>
                <div className="p-4 rounded-lg bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-white/[0.04] text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Internal Notes */}
              <div className="p-5 sm:p-6 rounded-xl bg-slate-50 dark:bg-[#0d1320] border border-slate-200 dark:border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Internal Engineering Notes
                  </div>
                  {!editingNotes && (
                    <button
                      onClick={() => setEditingNotes(true)}
                      className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 cursor-pointer font-medium"
                    >
                      Edit Notes
                    </button>
                  )}
                </div>

                {editingNotes ? (
                  <div className="space-y-2">
                    <textarea
                      rows={3}
                      value={notesDraft}
                      onChange={(e) => setNotesDraft(e.target.value)}
                      placeholder="Add private scoping notes, client call highlights, proposal dates, etc..."
                      className="w-full p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-white/[0.1] text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleSaveNotes}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-md cursor-pointer"
                      >
                        Save Note
                      </button>
                      <button
                        onClick={() => {
                          setNotesDraft(selectedInquiry.internalNotes || '');
                          setEditingNotes(false);
                        }}
                        className="px-3 py-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic">
                    {selectedInquiry.internalNotes ||
                      'No private notes yet. Click "Edit Notes" to record technical discovery notes, rate quotes, or meeting dates.'}
                  </p>
                )}
              </div>

              {/* Quick Actions Footer */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${selectedInquiry.email}?subject=Codex%20Technologies%20-%20Re:%20Project%20Inquiry%20(${selectedInquiry.id})`}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors shadow-sm"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Email Reply</span>
                  </a>

                  {selectedInquiry.status !== 'responded' && (
                    <button
                      onClick={() => handleStatusChange(selectedInquiry.id, 'responded')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] rounded-lg transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                      <span>Mark as Responded</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {selectedInquiry.status !== 'archived' && (
                    <button
                      onClick={() => handleStatusChange(selectedInquiry.id, 'archived')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-white/[0.06] rounded-lg transition-colors cursor-pointer"
                      title="Archive this inquiry"
                    >
                      <Archive className="w-3.5 h-3.5" />
                      <span>Archive</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(selectedInquiry.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-lg transition-colors cursor-pointer"
                    title="Permanently remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500">
              <FileText className="w-12 h-12 text-slate-400 dark:text-slate-700 mb-3" />
              <div className="text-sm font-medium text-slate-600 dark:text-slate-400">No inquiry selected</div>
              <p className="text-xs text-slate-500 mt-1">
                Select an inquiry from the sidebar to inspect client details and reply.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

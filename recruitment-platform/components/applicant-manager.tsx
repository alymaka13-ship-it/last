'use client';

import { useMemo, useState } from 'react';

type ApplicationStatus = 'PENDING' | 'REVIEW' | 'INTERVIEW' | 'OFFER' | 'HIRED' | 'REJECTED';

type VisaStatus = 'APPLIED' | 'PROCESSING' | 'APPROVED' | 'ON_HOLD' | 'REJECTED';

interface JobSummary {
  id: number;
  title: string;
}

interface ApplicantItem {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  cvUrl?: string;
  message: string;
  whatsapp?: string;
  status: ApplicationStatus;
  visaStatus: VisaStatus;
  interviewDate?: string | null;
  createdAt: string;
  job: JobSummary;
  notes: { id: number; author: string; content: string; createdAt: string }[];
}

interface Props {
  initialApplications: ApplicantItem[];
}

const statusOptions: { value: ApplicationStatus; label: string }[] = [
  { value: 'PENDING', label: 'قيد الانتظار' },
  { value: 'REVIEW', label: 'قيد المراجعة' },
  { value: 'INTERVIEW', label: 'تم تحديد مقابلة' },
  { value: 'OFFER', label: 'عرض' },
  { value: 'HIRED', label: 'تم التوظيف' },
  { value: 'REJECTED', label: 'مرفوض' },
];

const visaOptions: { value: VisaStatus; label: string }[] = [
  { value: 'APPLIED', label: 'تم التقديم' },
  { value: 'PROCESSING', label: 'قيد التجهيز' },
  { value: 'APPROVED', label: 'موافقة' },
  { value: 'ON_HOLD', label: 'قيد الوقف' },
  { value: 'REJECTED', label: 'مرفوضة' },
];

export default function ApplicantManager({ initialApplications }: Props) {
  const [applications, setApplications] = useState<ApplicantItem[]>(initialApplications);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [visaFilter, setVisaFilter] = useState('ALL');
  const [selectedApplicant, setSelectedApplicant] = useState<ApplicantItem | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [notesContent, setNotesContent] = useState('');
  const [message, setMessage] = useState('');

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch = search === '' || [app.firstName, app.lastName, app.email, app.phone, app.country, app.job.title].some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      );
      const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter;
      const matchesVisa = visaFilter === 'ALL' || app.visaStatus === visaFilter;
      return matchesSearch && matchesStatus && matchesVisa;
    });
  }, [applications, search, statusFilter, visaFilter]);

  const summary = useMemo(() => ({
    total: applications.length,
    pending: applications.filter((app) => app.status === 'PENDING').length,
    interview: applications.filter((app) => app.status === 'INTERVIEW').length,
    hired: applications.filter((app) => app.status === 'HIRED').length,
  }), [applications]);

  async function refreshApplications() {
    setIsSaving(true);
    const response = await fetch('/api/applications');
    const data = await response.json();
    setApplications(data);
    setIsSaving(false);
  }

  async function exportExcel() {
    const response = await fetch('/api/applications?export=excel');
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'applicants-export.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function updateApplication(applicationId: number, data: Partial<{ status: ApplicationStatus; visaStatus: VisaStatus; interviewDate: string; whatsapp: string }>) {
    setIsSaving(true);
    const response = await fetch('/api/applications', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: applicationId, ...data }),
    });
    const result = await response.json();
    if (result.application) {
      setApplications((prev) => prev.map((app) => app.id === applicationId ? result.application : app));
      setSelectedApplicant(result.application);
      setMessage(result.message || 'تم التحديث');
    }
    setIsSaving(false);
  }

  async function addNote() {
    if (!selectedApplicant || notesContent.trim() === '') return;
    setIsSaving(true);

    const response = await fetch('/api/application-notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ applicationId: selectedApplicant.id, author: 'Recruter', content: notesContent.trim() }),
    });
    const result = await response.json();
    if (result.note) {
      setSelectedApplicant({
        ...selectedApplicant,
        notes: [result.note, ...selectedApplicant.notes],
      });
      setApplications((prev) => prev.map((app) => app.id === selectedApplicant.id ? { ...app, notes: [result.note, ...app.notes] } : app));
      setNotesContent('');
      setMessage(result.message || 'تمت الإضافة');
    }
    setIsSaving(false);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-brand-200">إدارة المتقدمين</p>
          <h1 className="text-3xl font-semibold text-white">لوحة CRM</h1>
          <p className="mt-2 text-slate-400">البحث، تتبع حالة التأشيرات، جدولة المقابلات، وإضافة ملاحظات المتقدمين.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={exportExcel} className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
            تصدير Excel
          </button>
          <button type="button" onClick={refreshApplications} className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/5">
            تحديث القائمة
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-brand-200">الطلبات</p>
          <p className="mt-4 text-4xl font-semibold text-white">{summary.total}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-brand-200">قيد الانتظار</p>
          <p className="mt-4 text-4xl font-semibold text-white">{summary.pending}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-brand-200">مقابلات مجدولة</p>
          <p className="mt-4 text-4xl font-semibold text-white">{summary.interview}</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="بحث بالاسم أو البريد أو الوظيفة"
              className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
            />
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400">
              <option value="ALL">كل الحالات</option>
              {statusOptions.map((option) => (<option key={option.value} value={option.value}>{option.label}</option>))}
            </select>
            <select value={visaFilter} onChange={(event) => setVisaFilter(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400">
              <option value="ALL">كل التأشيرات</option>
              {visaOptions.map((option) => (<option key={option.value} value={option.value}>{option.label}</option>))}
            </select>
            <div className="flex items-center gap-3 text-sm text-slate-400">{isSaving ? 'جارٍ التحديث...' : message || 'احفظ أو اختر متقدماً لإظهار التفاصيل.'}</div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full table-auto border-collapse text-left text-sm text-slate-300">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="px-4 py-3">الاسم</th>
                  <th className="px-4 py-3">الوظيفة</th>
                  <th className="px-4 py-3">الحالة</th>
                  <th className="px-4 py-3">تأشيرة</th>
                  <th className="px-4 py-3">موعد المقابلة</th>
                  <th className="px-4 py-3">واتساب</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app) => (
                  <tr key={app.id} className="cursor-pointer border-b border-slate-800 transition hover:bg-slate-900/80" onClick={() => setSelectedApplicant(app)}>
                    <td className="px-4 py-4 text-white">{app.firstName} {app.lastName}</td>
                    <td className="px-4 py-4">{app.job.title}</td>
                    <td className="px-4 py-4">{statusOptions.find((item) => item.value === app.status)?.label || app.status}</td>
                    <td className="px-4 py-4">{visaOptions.find((item) => item.value === app.visaStatus)?.label || app.visaStatus}</td>
                    <td className="px-4 py-4">{app.interviewDate ? new Date(app.interviewDate).toLocaleDateString('ar-EG') : '-'}</td>
                    <td className="px-4 py-4">{app.whatsapp ? 'متاح' : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft">
          {selectedApplicant ? (
            <>
              <div className="space-y-3 rounded-3xl bg-slate-900/80 p-5">
                <h2 className="text-xl font-semibold text-white">تفاصيل المتقدم</h2>
                <p className="text-slate-400">{selectedApplicant.firstName} {selectedApplicant.lastName}</p>
                <p className="text-slate-400">{selectedApplicant.email} · {selectedApplicant.phone}</p>
                <p className="text-slate-400">{selectedApplicant.country}</p>
                <p className="text-slate-400">الوظيفة: {selectedApplicant.job.title}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={`mailto:${selectedApplicant.email}`} className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">بريد</a>
                  <a href={`https://wa.me/${selectedApplicant.whatsapp?.replace(/\D/g, '') || '201000000000'}?text=${encodeURIComponent('أهلاً، أريد متابعة طلبي.')}`} target="_blank" rel="noreferrer" className="rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-200 transition hover:bg-green-500/20">واتساب</a>
                  <a href={selectedApplicant.cvUrl || '#'} target="_blank" rel="noreferrer" className="rounded-full bg-brand-500/10 px-4 py-2 text-sm text-brand-100 transition hover:bg-brand-500/20">عرض السيرة</a>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-brand-200">تحديث الحالة</p>
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-sm text-slate-300">الحالة</label>
                    <select value={selectedApplicant.status} onChange={(event) => updateApplication(selectedApplicant.id, { status: event.target.value as ApplicationStatus })} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400">
                      {statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300">حالة التأشيرة</label>
                    <select value={selectedApplicant.visaStatus} onChange={(event) => updateApplication(selectedApplicant.id, { visaStatus: event.target.value as VisaStatus })} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400">
                      {visaOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300">موعد المقابلة</label>
                    <input type="datetime-local" value={selectedApplicant.interviewDate ? new Date(selectedApplicant.interviewDate).toISOString().slice(0, 16) : ''} onChange={(event) => updateApplication(selectedApplicant.id, { interviewDate: event.target.value })} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400" />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-brand-200">الملاحظات</p>
                <div className="mt-4 space-y-3">
                  {selectedApplicant.notes.map((note) => (
                    <div key={note.id} className="rounded-2xl bg-slate-950/80 p-4 text-slate-300">
                      <p className="text-sm font-semibold text-white">{note.author}</p>
                      <p className="mt-2 text-sm leading-6">{note.content}</p>
                      <p className="mt-2 text-xs text-slate-500">{new Date(note.createdAt).toLocaleString('ar-EG')}</p>
                    </div>
                  ))}
                  {!selectedApplicant.notes.length && <p className="text-sm text-slate-500">لا توجد ملاحظات حتى الآن.</p>}
                </div>
                <div className="mt-4 space-y-3">
                  <textarea value={notesContent} onChange={(event) => setNotesContent(event.target.value)} placeholder="أضف ملاحظة جديدة" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400" rows={4} />
                  <button type="button" onClick={addNote} className="inline-flex items-center justify-center rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
                    حفظ الملاحظة
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-3xl bg-slate-900/80 p-6 text-slate-400">اختر متقدماً من الجدول لعرض التفاصيل والملاحظات.</div>
          )}
        </aside>
      </div>
    </div>
  );
}

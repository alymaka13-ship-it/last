'use client';

import { useEffect, useMemo, useState } from 'react';

interface JobItem {
  id: number;
  title: string;
  slug: string;
  country: string;
  category: string;
  experience: string;
  salary: string;
  location: string;
  status: string;
  postedAt: string;
}

interface Props {
  initialJobs: JobItem[];
}

const defaultForm = {
  title: '',
  slug: '',
  country: '',
  category: '',
  experience: '',
  salary: '',
  location: '',
  description: '',
  requirements: '',
  responsibilities: '',
  status: 'OPEN',
};

export default function AdminJobsManager({ initialJobs }: Props) {
  const [jobs, setJobs] = useState<JobItem[]>(initialJobs);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState(defaultForm);

  const jobCount = jobs.length;
  const openCount = jobs.filter((job) => job.status === 'OPEN').length;

  useEffect(() => {
    setJobs(initialJobs);
  }, [initialJobs]);

  async function refreshJobs() {
    setIsLoading(true);
    const response = await fetch('/api/jobs');
    const data = await response.json();
    setJobs(data);
    setIsLoading(false);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const response = await fetch('/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const result = await response.json();
    setMessage(result.message || 'تمت العملية');
    setForm(defaultForm);
    await refreshJobs();
  }

  async function handleDelete(jobId: number) {
    if (!confirm('هل تريد حذف هذه الوظيفة؟')) return;
    setIsLoading(true);
    await fetch(`/api/jobs?id=${jobId}`, { method: 'DELETE' });
    await refreshJobs();
  }

  const statusCounts = useMemo(
    () => ({ open: openCount, total: jobCount }),
    [jobCount, openCount]
  );

  return (
    <div className="space-y-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="card p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-brand-200">عدد الوظائف</p>
          <p className="mt-4 text-4xl font-semibold text-white">{statusCounts.total}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-brand-200">الوظائف المفتوحة</p>
          <p className="mt-4 text-4xl font-semibold text-white">{statusCounts.open}</p>
        </div>
      </div>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6">
        <h2 className="text-xl font-semibold text-white">إضافة وظيفة جديدة</h2>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {['title', 'slug', 'country', 'category', 'experience', 'salary', 'location'].map((field) => (
              <label key={field} className="space-y-2 text-sm text-slate-200">
                {field === 'title' ? 'المسمى الوظيفي' : field === 'slug' ? 'رابط الوظيفة' : field === 'country' ? 'الدولة' : field === 'category' ? 'التخصص' : field === 'experience' ? 'الخبرة' : field === 'salary' ? 'الراتب' : 'الموقع'}
                <input
                  required
                  value={(form as any)[field]}
                  onChange={(event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
                />
              </label>
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <label className="space-y-2 text-sm text-slate-200">
              الحالة
              <select
                value={form.status}
                onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
              >
                <option value="OPEN">OPEN</option>
                <option value="PENDING">PENDING</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              متطلبات
              <input
                required
                value={form.requirements}
                onChange={(event) => setForm((prev) => ({ ...prev, requirements: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              المهام
              <input
                required
                value={form.responsibilities}
                onChange={(event) => setForm((prev) => ({ ...prev, responsibilities: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
              />
            </label>
          </div>
          <label className="space-y-2 text-sm text-slate-200">
            الوصف
            <textarea
              required
              value={form.description}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
              rows={4}
            />
          </label>
          <button type="submit" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
            حفظ الوظيفة
          </button>
          {message && <p className="text-sm text-brand-200">{message}</p>}
        </form>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white">قائمة الوظائف</h2>
        <div className="grid gap-4">
          {jobs.map((job) => (
            <article key={job.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                  <p className="mt-2 text-slate-400">{job.country} · {job.category} · {job.experience}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => handleDelete(job.id)} className="rounded-full bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20">
                    حذف
                  </button>
                  <a href={`/jobs/${job.slug}`} className="rounded-full bg-brand-500/10 px-4 py-2 text-sm font-semibold text-brand-200 transition hover:bg-brand-500/20">
                    عرض
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

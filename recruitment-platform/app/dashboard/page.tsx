import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import DarkModeToggle from '@/components/dark-mode-toggle';

export const dynamic = 'force-dynamic';

async function getStatistics() {
  const jobs = await prisma.job.count();
  const applications = await prisma.application.count();
  const openJobs = await prisma.job.count({ where: { status: 'OPEN' } });
  const interviews = await prisma.application.count({ where: { status: 'INTERVIEW' } });
  const visaProcessing = await prisma.application.count({ where: { visaStatus: 'PROCESSING' } });
  const visaApproved = await prisma.application.count({ where: { visaStatus: 'APPROVED' } });

  return { jobs, applications, openJobs, interviews, visaProcessing, visaApproved };
}

export default async function DashboardPage() {
  const stats = await getStatistics();

  return (
    <main className="min-h-screen px-6 py-10 text-slate-100">
      <div className="container mx-auto space-y-10">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-200">لوحة إدارة Makkah Ali</p>
              <h1 className="section-title text-white">لوحة CRM ومتابعة المتقدمين</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <DarkModeToggle />
              <Link href="/dashboard/applicants" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
                إدارة المتقدمين
              </Link>
              <Link href="/dashboard/jobs" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">
                إدارة الوظائف
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3 xl:grid-cols-6">
            <div className="card p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-brand-200">الوظائف</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.jobs}</p>
            </div>
            <div className="card p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-brand-200">الطلبات</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.applications}</p>
            </div>
            <div className="card p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-brand-200">مقابلات مجدولة</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.interviews}</p>
            </div>
            <div className="card p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-brand-200">تأشيرات قيد التجهيز</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.visaProcessing}</p>
            </div>
            <div className="card p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-brand-200">تأشيرات معتمدة</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.visaApproved}</p>
            </div>
            <div className="card p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-brand-200">الوظائف المفتوحة</p>
              <p className="mt-4 text-4xl font-semibold text-white">{stats.openJobs}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

import { prisma } from '@/lib/prisma';
import AdminJobsManager from '@/components/admin-jobs-manager';

export const dynamic = 'force-dynamic';

async function getJobs() {
  return prisma.job.findMany({ orderBy: { postedAt: 'desc' } });
}

export default async function DashboardJobsPage() {
  const jobs = await getJobs();

  return (
    <main className="min-h-screen px-6 py-10 text-slate-100">
      <div className="container mx-auto space-y-8">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-200">إدارة الوظائف</p>
              <h1 className="section-title text-white">أضف، حرر، أو احذف عروض العمل بسرعة</h1>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <a href="/jobs" className="rounded-full border border-white/10 px-4 py-2 transition hover:bg-white/5">عرض الوظائف</a>
              <a href="/dashboard" className="rounded-full border border-white/10 px-4 py-2 transition hover:bg-white/5">العودة للوحة</a>
            </div>
          </div>
        </section>

        <AdminJobsManager initialJobs={jobs} />
      </div>
    </main>
  );
}

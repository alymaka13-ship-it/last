import { prisma } from '@/lib/prisma';
import JobsBrowser from '@/components/jobs-browser';

export const dynamic = 'force-dynamic';

async function getJobs() {
  return prisma.job.findMany({ orderBy: { postedAt: 'desc' } });
}

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <main className="min-h-screen px-6 py-10 text-slate-100">
      <div className="container mx-auto space-y-10">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-200">الوظائف المتاحة</p>
              <h1 className="section-title text-white">اختر الوظيفة المناسبة لك الآن</h1>
            </div>
            <p className="max-w-xl text-slate-400">فلترة حسب الدولة، الخبرة، الراتب، والفئة لتصل مباشرة إلى أفضل عروض السفر والعمل.</p>
          </div>
        </section>

        <JobsBrowser jobs={jobs.map((job) => ({
          ...job,
          postedAt: job.postedAt.toISOString(),
        }))} />
      </div>
    </main>
  );
}

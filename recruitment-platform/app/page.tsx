import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

async function getRecentJobs() {
  return prisma.job.findMany({
    orderBy: { postedAt: 'desc' },
    take: 4,
  });
}

export default async function HomePage() {
  const jobs = await getRecentJobs();

  return (
    <main className="min-h-screen px-6 py-10 text-slate-100">
      <section className="container mx-auto mb-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-brand-600/10 px-4 py-2 text-sm font-semibold text-brand-200">
              منصة توظيف احترافية
            </p>
            <h1 className="section-title max-w-3xl text-white">
              إدارة الوظائف وتقديم الطلبات للشركات الدولية بسلاسة.
            </h1>
            <p className="mt-6 max-w-2xl leading-8 text-slate-300">
              نظام مبني للترقية من موقع تعريف إلى منصة توظيف متكاملة. لوحة تحكم لأصحاب العمل، صفحات وظائف منفصلة، رفع سيرة ذاتية، تتبع حالة الطلبات، وإرسال إشعارات بالبريد.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/jobs" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
                تصفح الوظائف
              </Link>
              <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">
                لوحة التحكم
              </Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
            <h2 className="mb-6 text-2xl font-semibold text-white">أحدث الوظائف المنشورة</h2>
            <div className="space-y-4">
              {jobs.map((job) => (
                <Link key={job.id} href={`/jobs/${job.slug}`} className="block rounded-3xl border border-white/10 bg-slate-900/80 p-5 transition hover:border-brand-400/40 hover:bg-slate-900">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                      <p className="mt-1 text-slate-400">{job.country} · {job.category}</p>
                    </div>
                    <span className="rounded-full bg-brand-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">{job.salary}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

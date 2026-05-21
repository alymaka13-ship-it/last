import { prisma } from '@/lib/prisma';
import Link from 'next/link';

interface Props {
  params: { slug: string };
}

export const dynamic = 'force-dynamic';

async function getJob(slug: string) {
  return prisma.job.findUnique({ where: { slug } });
}

export default async function JobPage({ params }: Props) {
  const job = await getJob(params.slug);

  if (!job) {
    return (
      <main className="min-h-screen px-6 py-20 text-slate-100">
        <div className="container mx-auto rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 text-center shadow-soft">
          <h1 className="text-3xl font-semibold text-white">الوظيفة غير موجودة</h1>
          <p className="mt-4 text-slate-400">يرجى التحقق من الرابط أو العودة إلى صفحة الوظائف.</p>
          <Link href="/jobs" className="mt-8 inline-flex rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
            العودة إلى الوظائف
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-10 text-slate-100">
      <div className="container mx-auto space-y-10">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-soft">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-200">{job.country} · {job.location}</p>
              <h1 className="mt-4 text-4xl font-bold text-white">{job.title}</h1>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="rounded-full bg-white/5 px-4 py-2">{job.category}</span>
                <span className="rounded-full bg-white/5 px-4 py-2">{job.salary}</span>
                <span className="rounded-full bg-white/5 px-4 py-2">{job.experience}</span>
              </div>
            </div>
            <div className="space-y-3 rounded-3xl border border-brand-600/20 bg-brand-600/5 p-6 text-slate-100">
              <p className="text-sm uppercase tracking-[0.22em] text-brand-200">تقديم سريع</p>
              <p className="text-lg font-semibold">ارسل طلبك الآن عبر واتساب</p>
              <a href={`https://wa.me/201001234567?text=${encodeURIComponent(`أرغب في التقديم على وظيفة ${job.title}`)}`} target="_blank" className="block rounded-full bg-brand-500 px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
                قدم عبر واتساب
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="space-y-8">
              <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
                <h2 className="text-2xl font-semibold text-white">الوصف الوظيفي</h2>
                <p className="mt-4 leading-8 text-slate-300">{job.description}</p>
              </article>

              <article className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
                  <h3 className="text-lg font-semibold text-white">المهام</h3>
                  <p className="mt-4 text-slate-300 leading-7">{job.responsibilities}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
                  <h3 className="text-lg font-semibold text-white">المتطلبات</h3>
                  <p className="mt-4 text-slate-300 leading-7">{job.requirements}</p>
                </div>
              </article>
            </div>

            <aside className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8">
              <div>
                <h3 className="text-lg font-semibold text-white">تابع الطلب</h3>
                <p className="mt-3 text-slate-400">يمكنك تقديم طلب عبر النموذج أو حفظ الرابط وتتبعه لاحقاً من لوحة التحكم.</p>
              </div>
              <a href="#apply" className="block rounded-full bg-brand-500 px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
                ابدأ التقديم
              </a>
              <div className="rounded-3xl bg-slate-950/70 p-5 text-slate-300">
                <p className="text-sm uppercase tracking-[0.22em] text-brand-200">حالة الوظيفة</p>
                <p className="mt-3 text-xl font-semibold text-white">{job.status === 'OPEN' ? 'متاحة' : job.status === 'PENDING' ? 'قيد المراجعة' : 'مغلقة'}</p>
              </div>
            </aside>
          </div>

          <section id="apply" className="mt-10 rounded-3xl border border-white/10 bg-slate-900/80 p-8">
            <h2 className="text-2xl font-semibold text-white">نموذج التقديم</h2>
            <p className="mt-3 text-slate-400">ارسل سيرتك الذاتية ورسالتك مباشرةً إلى فريق التوظيف.</p>
            <form action="/api/applications" method="post" encType="multipart/form-data" className="mt-8 grid gap-6">
              <input type="hidden" name="jobId" value={job.id} />
              <div className="grid gap-4 lg:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-200">
                  الاسم الأول
                  <input required name="firstName" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-brand-400" />
                </label>
                <label className="space-y-2 text-sm text-slate-200">
                  الاسم الأخير
                  <input required name="lastName" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-brand-400" />
                </label>
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                <label className="space-y-2 text-sm text-slate-200">
                  البريد الإلكتروني
                  <input required type="email" name="email" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-brand-400" />
                </label>
                <label className="space-y-2 text-sm text-slate-200">
                  رقم الهاتف
                  <input required type="tel" name="phone" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-brand-400" />
                </label>
                <label className="space-y-2 text-sm text-slate-200">
                  رابط واتساب
                  <input name="whatsapp" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-brand-400" />
                </label>
              </div>
              <label className="space-y-2 text-sm text-slate-200">
                رسالة قصيرة
                <textarea required name="message" rows={4} className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-brand-400"></textarea>
              </label>
              <label className="space-y-2 text-sm text-slate-200">
                رفع السيرة الذاتية (PDF / DOCX)
                <input required type="file" name="cv" accept=".pdf,.doc,.docx" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none" />
              </label>
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-brand-400">
                تقديم الطلب
              </button>
            </form>
          </section>
        </section>
      </div>
    </main>
  );
}

import { prisma } from '@/lib/prisma';
import ApplicantManager from '@/components/applicant-manager';
import DarkModeToggle from '@/components/dark-mode-toggle';

export const dynamic = 'force-dynamic';

async function getApplications() {
  return prisma.application.findMany({
    orderBy: { createdAt: 'desc' },
    include: { job: true, notes: true },
  });
}

export default async function ApplicantsDashboardPage() {
  const applications = await getApplications();

  return (
    <main className="min-h-screen px-6 py-10 text-slate-100">
      <div className="container mx-auto space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-brand-200">لوحة المتقدمين</p>
            <h1 className="text-3xl font-semibold text-white">CRM المتقدمين</h1>
          </div>
          <DarkModeToggle />
        </div>
        <ApplicantManager initialApplications={applications.map((application) => ({
          ...application,
          createdAt: application.createdAt.toISOString(),
          interviewDate: application.interviewDate?.toISOString() ?? null,
          notes: application.notes.map((note) => ({
            ...note,
            createdAt: note.createdAt.toISOString(),
          })),
        }))} />
      </div>
    </main>
  );
}

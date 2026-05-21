import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { prisma } from '@/lib/prisma';
import { sendApplicationNotification } from '@/lib/mailer';

export const dynamic = 'force-dynamic';

async function saveUpload(file: File) {
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
  await fs.mkdir(uploadsDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '-')}`;
  const filepath = path.join(uploadsDir, filename);
  await fs.writeFile(filepath, buffer);

  return `/uploads/${filename}`;
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const jobId = Number(formData.get('jobId'));
  const firstName = String(formData.get('firstName') || '');
  const lastName = String(formData.get('lastName') || '');
  const email = String(formData.get('email') || '');
  const phone = String(formData.get('phone') || '');
  const country = String(formData.get('country') || '');
  const whatsapp = String(formData.get('whatsapp') || '');
  const message = String(formData.get('message') || '');
  const cvFile = formData.get('cv') as File | null;

  if (!jobId || !firstName || !lastName || !email || !phone || !country || !message || !cvFile) {
    return NextResponse.json({ error: 'جميع الحقول مطلوبة' }, { status: 400 });
  }

  const cvUrl = await saveUpload(cvFile);
  const application = await prisma.application.create({
    data: {
      jobId,
      firstName,
      lastName,
      email,
      phone,
      country,
      whatsapp: whatsapp || null,
      message,
      cvUrl,
      status: 'PENDING',
      visaStatus: 'APPLIED',
    },
  });

  const job = await prisma.job.findUnique({ where: { id: jobId } });
  await sendApplicationNotification({
    firstName,
    lastName,
    email,
    phone,
    whatsapp,
    jobTitle: job?.title ?? 'Unknown Job',
    message,
    cvUrl: `${process.env.NEXT_PUBLIC_BASE_URL || ''}${cvUrl}`,
  });

  return NextResponse.json({ message: 'تم إرسال طلبك وسيتم التواصل معك قريباً', application });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const search = url.searchParams.get('search');
  const status = url.searchParams.get('status');
  const visaStatus = url.searchParams.get('visaStatus');
  const country = url.searchParams.get('country');
  const exportMode = url.searchParams.get('export');

  const where: any = {
    AND: [
      status ? { status } : {},
      visaStatus ? { visaStatus } : {},
      country ? { country: { contains: country, mode: 'insensitive' } } : {},
      search
        ? {
            OR: [
              { firstName: { contains: search, mode: 'insensitive' } },
              { lastName: { contains: search, mode: 'insensitive' } },
              { email: { contains: search, mode: 'insensitive' } },
              { phone: { contains: search, mode: 'insensitive' } },
              { message: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {},
    ],
  };

  const applications = await prisma.application.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: { job: true, notes: true },
  });

  if (exportMode === 'excel') {
    const csvRows = [
      ['ID', 'الاسم', 'البريد', 'الهاتف', 'الدولة', 'الوظيفة', 'الحالة', 'حالة التأشيرة', 'تاريخ التقديم', 'رابط السيرة الذاتية'],
      ...applications.map((app) => [
        app.id,
        `${app.firstName} ${app.lastName}`,
        app.email,
        app.phone,
        app.country,
        app.job.title,
        app.status,
        app.visaStatus,
        app.createdAt.toISOString(),
        `${process.env.NEXT_PUBLIC_BASE_URL || ''}${app.cvUrl || ''}`,
      ]),
    ];
    const csv = csvRows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');

    return new Response(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="applicants-export.csv"',
      },
    });
  }

  return NextResponse.json(applications);
}

export async function PUT(request: Request) {
  const body = await request.json();
  const { id, status, visaStatus, interviewDate, notes, whatsapp } = body;

  if (!id) {
    return NextResponse.json({ error: 'معرف الطلب مطلوب' }, { status: 400 });
  }

  const updateData: any = {};

  if (status) updateData.status = status;
  if (visaStatus) updateData.visaStatus = visaStatus;
  if (whatsapp !== undefined) updateData.whatsapp = whatsapp;
  if (interviewDate) updateData.interviewDate = new Date(interviewDate);

  const application = await prisma.application.update({
    where: { id },
    data: updateData,
    include: { job: true, notes: true },
  });

  if (notes && Array.isArray(notes)) {
    for (const note of notes) {
      if (note.content && note.author) {
        await prisma.applicationNote.create({
          data: {
            applicationId: id,
            author: note.author,
            content: note.content,
          },
        });
      }
    }
  }

  return NextResponse.json({ message: 'تم تحديث حالة المتقدم', application });
}

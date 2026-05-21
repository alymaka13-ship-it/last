import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const body = await request.json();
  const { applicationId, author, content } = body;

  if (!applicationId || !author || !content) {
    return NextResponse.json({ error: 'جميع الحقول مطلوبة' }, { status: 400 });
  }

  const note = await prisma.applicationNote.create({
    data: {
      applicationId,
      author,
      content,
    },
  });

  return NextResponse.json({ message: 'تم إضافة الملاحظة', note });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const applicationId = Number(url.searchParams.get('applicationId'));

  if (!applicationId) {
    return NextResponse.json({ error: 'معرف الطلب غير صحيح' }, { status: 400 });
  }

  const notes = await prisma.applicationNote.findMany({
    where: { applicationId },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(notes);
}

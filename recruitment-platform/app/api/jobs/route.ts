import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const country = url.searchParams.get('country');
  const category = url.searchParams.get('category');
  const experience = url.searchParams.get('experience');
  const salary = url.searchParams.get('salary');
  const search = url.searchParams.get('search');

  const jobs = await prisma.job.findMany({
    where: {
      AND: [
        country ? { country } : {},
        category ? { category } : {},
        experience ? { experience } : {},
        salary ? { salary } : {},
        search
          ? {
              OR: [
                { title: { contains: search, mode: 'insensitive' } },
                { country: { contains: search, mode: 'insensitive' } },
                { category: { contains: search, mode: 'insensitive' } },
                { location: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {},
      ],
    },
    orderBy: { postedAt: 'desc' },
  });

  return NextResponse.json(jobs);
}

export async function POST(request: Request) {
  const body = await request.json();
  const {
    title,
    slug,
    country,
    category,
    experience,
    salary,
    location,
    description,
    requirements,
    responsibilities,
    status,
  } = body;

  if (!title || !slug || !country || !category || !experience || !salary || !location || !description) {
    return NextResponse.json({ error: 'جميع الحقول مطلوبة' }, { status: 400 });
  }

  const job = await prisma.job.create({
    data: {
      title,
      slug,
      country,
      category,
      experience,
      salary,
      location,
      description,
      requirements,
      responsibilities,
      status,
    },
  });

  return NextResponse.json({ message: 'تم إضافة الوظيفة', job });
}

export async function DELETE(request: Request) {
  const url = new URL(request.url);
  const idParam = url.searchParams.get('id');
  const id = idParam ? Number(idParam) : null;

  if (!id) {
    return NextResponse.json({ error: 'معرف الوظيفة غير صحيح' }, { status: 400 });
  }

  await prisma.job.delete({ where: { id } });
  return NextResponse.json({ message: 'تم حذف الوظيفة بنجاح' });
}

export async function PUT(request: Request) {
  const body = await request.json();
  const { id, ...data } = body;

  if (!id) {
    return NextResponse.json({ error: 'معرف الوظيفة مطلوب' }, { status: 400 });
  }

  const job = await prisma.job.update({ where: { id }, data });
  return NextResponse.json({ message: 'تم تحديث الوظيفة', job });
}

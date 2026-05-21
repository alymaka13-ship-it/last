import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT || 587),
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendApplicationNotification({
  firstName,
  lastName,
  email,
  phone,
  whatsapp,
  jobTitle,
  message,
  cvUrl,
}: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  whatsapp?: string;
  jobTitle: string;
  message: string;
  cvUrl?: string;
}) {
  const html = `
    <h2>طلب توظيف جديد</h2>
    <p><strong>الاسم:</strong> ${firstName} ${lastName}</p>
    <p><strong>البريد:</strong> ${email}</p>
    <p><strong>الهاتف:</strong> ${phone}</p>
    <p><strong>واتساب:</strong> ${whatsapp || '-'} </p>
    <p><strong>الوظيفة:</strong> ${jobTitle}</p>
    <p><strong>السيرة الذاتية:</strong> ${cvUrl ? `<a href="${cvUrl}">عرض الملف</a>` : 'غير متوفر'}</p>
    <p><strong>الرسالة:</strong></p>
    <p>${message.replace(/\n/g, '<br />')}</p>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER,
    subject: `طلب توظيف جديد: ${jobTitle}`,
    html,
  });
}

import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, companyName, phone, password } = body;

    // Create Approval Token
    const token = jwt.sign(
      { fullName, email, companyName, phone, password },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const approveLink = `${process.env.NEXT_PUBLIC_BASE_URL}/api/approve?token=${token}`;

    // Setup Mailer (Should be configured with real credentials in .env)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Send Email to Admin
    await transporter.sendMail({
      from: '"VetCloud System" <no-reply@vetcloud.app>',
      to: ADMIN_EMAIL,
      subject: `طلب تسجيل جديد: ${companyName}`,
      html: `
        <div dir="rtl" style="font-family: Cairo, sans-serif; border: 1px solid #e2e8f0; padding: 20px; border-radius: 15px;">
          <h2 style="color: #14b8a6;">وصلك طلب تسجيل جديد لنظام VetCloud</h2>
          <hr />
          <p><strong>الاسم:</strong> ${fullName}</p>
          <p><strong>البريد:</strong> ${email}</p>
          <p><strong>الشركة:</strong> ${companyName}</p>
          <p><strong>رقم الهاتف:</strong> ${phone}</p>
          <hr />
          <p>للموافقة على هذا الطلب وإنشاء قاعدة بيانات أودو تلقائياً، اضغط على الزر أدناه:</p>
          <a href="${approveLink}" style="display: inline-block; background: #14b8a6; color: white; padding: 12px 25px; border-radius: 10px; text-decoration: none; font-weight: bold;">الموافقة وتفعيل النظام</a>
          <p style="color: #64748b; font-size: 0.8em; margin-top: 20px;">سيتم إنشاء الدومين: <strong>${companyName}.vetcloud.app</strong></p>
        </div>
      `,
    });

    return NextResponse.json({ message: 'Success' }, { status: 200 });
  } catch (error) {
    console.error('Error in registration API:', error);
    return NextResponse.json({ message: 'Error' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { exec } from 'child_process';
import { promisify } from 'util';

const execPromise = promisify(exec);
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');

  if (!token) {
    return new Response('Token missing', { status: 400 });
  }

  try {
    // Verify Token
    const decoded: any = jwt.verify(token, JWT_SECRET);
    const { fullName, email, companyName, phone, password } = decoded;

    console.log(`Starting provisioning for: ${companyName}`);

    // Execute the Provisioning Script
    // Arguments: subdomain email password fullName phone
    const scriptPath = './scripts/provision.sh';
    const { stdout, stderr } = await execPromise(`bash ${scriptPath} "${companyName}" "${email}" "${password}" "${fullName}" "${phone}"`);

    if (stderr) {
      console.warn('Script Warning:', stderr);
    }

    console.log('Script Output:', stdout);

    return new Response(`
      <div dir="rtl" style="font-family: Cairo, sans-serif; text-align: center; padding: 50px;">
        <h1 style="color: #14b8a6;">تم التفعيل بنجاح!</h1>
        <p>تم إنشاء قاعدة البيانات وإعداد الدومين الفرعي: <strong>${companyName}.vetcloud.app</strong></p>
        <p>تم إرسال بيانات الدخول للعميل تلقائياً.</p>
        <a href="/" style="color: #14b8a6;">العودة للموقع</a>
      </div>
    `, { 
        status: 200, 
        headers: { 'Content-Type': 'text/html; charset=utf-8' } 
    });

  } catch (error) {
    console.error('Approval Error:', error);
    return new Response('Error processing approval', { status: 500 });
  }
}

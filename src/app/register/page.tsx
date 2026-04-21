"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    phone: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
      } else {
        alert('حدث خطأ أثناء إرسال الطلب. يرجى المحاولة لاحقاً.');
      }
    } catch (error) {
      console.error(error);
      alert('خطأ في الاتصال بالسيرفر.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-2xl text-center space-y-6 border border-teal-100 dark:border-teal-900/30">
          <div className="w-20 h-20 bg-teal-100 dark:bg-teal-900/30 text-teal-600 rounded-full flex items-center justify-center mx-auto text-4xl animate-bounce">
            ✓
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">طلبك قيد المراجعة!</h2>
          <p className="text-slate-600 dark:text-slate-400">
            شكراً لتسجيلك في VetCloud. تم إرسال طلبك للإدارة، ستتلقى بريداً إلكترونياً بمجرد تفعيل نسختك التجريبية وتجهيز الدومين الفرعي الخاص بك.
          </p>
          <Link href="/" className="inline-block premium-gradient text-white px-8 py-3 rounded-xl font-bold">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Right side: Form */}
      <div className="flex items-center justify-center p-8 lg:p-16 bg-white dark:bg-slate-950">
        <div className="max-w-md w-full space-y-8">
          <div className="space-y-2">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center text-white font-bold text-xl">V</div>
              <span className="text-xl font-bold text-slate-900 dark:text-white">VetCloud</span>
            </Link>
            <h1 className="text-4xl font-black text-slate-900 dark:text-white">ابدأ رحلتك اليوم</h1>
            <p className="text-slate-500">أدخل بياناتك لإنشاء بيئة Odoo المخصصة لك في ثوانٍ.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">الاسم الكامل</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                placeholder="أحمد محمد"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">البريد الإلكتروني</label>
              <input 
                required
                type="email" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                placeholder="name@company.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">اسم العيادة / الشركة (سيستخدم كدومين فرعي)</label>
              <div className="relative">
                <input 
                  required
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-teal-500 outline-none transition-all ltr"
                  placeholder="my-clinic"
                  value={formData.companyName}
                  onChange={(e) => setFormData({...formData, companyName: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">.vetcloud.app</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">رقم الهاتف</label>
              <input 
                required
                type="tel" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                placeholder="+966 50 000 0000"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">كلمة مرور النظام الجديد</label>
              <input 
                required
                type="password" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full premium-gradient text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'جاري إرسال الطلب...' : 'إرسال طلب التفعيل'}
            </button>

            <p className="text-center text-sm text-slate-500">
              بالنقر على الزر، أنت توافق على <a href="#" className="text-teal-600 underline">شروط الخدمة</a> و <a href="#" className="text-teal-600 underline">سياسة الخصوصية</a>.
            </p>
          </form>
        </div>
      </div>

      {/* Left side: Visual */}
      <div className="hidden lg:flex flex-col justify-center p-16 premium-gradient text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="relative z-10 space-y-12">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center text-3xl">🐾</div>
            <h2 className="text-4xl font-black">لماذا نطلب هذه البيانات؟</h2>
            <p className="text-xl text-teal-50 text-balance leading-relaxed">
              نقوم بإنشاء قاعدة بيانات Odoo مخصصة لعيادتك حصرياً. اسم العيادة سيحدد الرابط الخاص بك (مثلاً: clinic.vetcloud.app) لتتمكن من الوصول لنظامك من أي مكان.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="font-bold text-2xl mb-1">100%</div>
              <div className="text-teal-100 text-sm">خصوصية بياناتك</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="font-bold text-2xl mb-1">24/7</div>
              <div className="text-teal-100 text-sm">دعم فني متخصص</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

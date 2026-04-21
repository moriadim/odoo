import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full z-50 glass shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">V</div>
              <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">VetCloud</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-slate-600 dark:text-slate-300 font-medium">
              <a href="#features" className="hover:text-teal-600 transition-colors">المميزات</a>
              <a href="#pricing" className="hover:text-teal-600 transition-colors">الأسعار</a>
              <a href="#contact" className="hover:text-teal-600 transition-colors">تواصل معنا</a>
            </div>
            <Link href="/register" className="premium-gradient text-white px-6 py-2.5 rounded-full font-semibold shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5">
              ابدأ تجربتك المجانية
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-teal-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center lg:text-right flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-8">
              <h1 className="text-5xl lg:text-7xl font-black text-slate-900 dark:text-white leading-[1.1]">
                نظام الإدارة <span className="text-transparent bg-clip-text premium-gradient">البيطرية</span> الأكثر ذكاءً
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl">
                قم بإدارة عيادتك أو مركزك البيطري بقوة نظام Odoo العالمي. واجهة مبسطة، أداء فائق، وتقنيات سحابية في متناول يدك.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link href="/register" className="premium-gradient text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                  انضم إلينا الآن
                </Link>
                <button className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
                  شاهد العرض المباشر
                </button>
              </div>
              <div className="flex items-center gap-6 pt-4 text-slate-500 justify-center lg:justify-start">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                  <span>تجربة 15 يوم مجاناً</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                  <span>بدون بطاقة ائتمان</span>
                </div>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070" 
                  alt="Management System Dashboard" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 premium-gradient rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">لماذا تختار VetCloud؟</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">نجمع بين قوة Odoo وواجهة سهلة الاستخدام مخصصة حصرياً للأطباء البيطريين</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "سجلات مرضى ذكية", desc: "أرشفة كاملة لتاريخ الحيوانات الأليفة، اللقاحات، والعمليات الجراحية بنقرة واحدة.", icon: "🏥" },
              { title: "إدارة المخزون والعيادة", desc: "تتبع الأدوية والمستلزمات تلقائياً مع نظام تنبيهات لانتهاء الصلاحية.", icon: "💊" },
              { title: "حسابات وفواتير دقيقة", desc: "نظام مالي متكامل يدعم الضرائب العربية والفوترة الإلكترونية المتوافقة مع Odoo.", icon: "💰" }
            ].map((f, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 border border-slate-100 dark:border-slate-700">
                <div className="text-4xl mb-6">{f.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{f.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 italic line-height-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section className="py-20 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-teal-600 mb-8">نظام موثوق من قبل رواد الطب البيطري</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale">
            <span className="text-2xl font-bold">VET-TECH</span>
            <span className="text-2xl font-bold">ANIMAL CARE</span>
            <span className="text-2xl font-bold">PET CLINIC</span>
            <span className="text-2xl font-bold">ODOO PARTNER</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center text-white font-bold text-xl">V</div>
            <span className="text-xl font-bold text-slate-900 dark:text-white">VetCloud</span>
          </div>
          <p className="text-slate-500">© 2026 جميع الحقوق محفوظة لشركة VetCloud التقنية.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-teal-600">Twitter</a>
            <a href="#" className="text-slate-400 hover:text-teal-600">LinkedIn</a>
            <a href="#" className="text-slate-400 hover:text-teal-600">Instagram</a>
          </div>
        </div>
      </footer>
    </main>
  );
}


import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-32 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-right">
          <h2 className="text-blue-500 font-semibold tracking-wide uppercase mb-4">
            مهندس إلكترونيات ونظم مدمجة
          </h2>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            نحول <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-cyan-400">الخيال التقني</span> إلى واقع ملموس
          </h1>
          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0">
            متخصص في تصميم الدوائر المطبوعة (PCB)، برمجة المتحكمات الدقيقة، وتطوير حلول إنترنت الأشياء (IoT). بخبرة تزيد عن 5 سنوات في بناء الأجهزة الذكية والأنظمة الصناعية.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25">
              تصفح المشاريع
            </button>
            <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-bold transition-all border border-slate-700">
              تواصل معي
            </button>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="w-64 h-64 md:w-80 md:h-80 mx-auto relative z-10">
            <img 
              src="https://picsum.photos/seed/engineer/600/600" 
              alt="Profile" 
              className="rounded-full border-4 border-slate-800 shadow-2xl object-cover w-full h-full"
            />
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur opacity-20 animate-pulse"></div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

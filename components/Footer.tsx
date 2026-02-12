
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-right">
          <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
            <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <span className="text-xl font-bold text-white">مهندس إلكترونيات</span>
          </div>
          <p className="text-slate-500 text-sm max-w-sm">
            نصمم المستقبل بشغف هندسي ودقة إلكترونية. متاح للعمل الحر والتعاون في المشاريع التقنية المبتكرة.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors">GitHub</a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors">Twitter</a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors">Email</a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900 text-center text-slate-600 text-xs">
        &copy; {new Date().getFullYear()} جميع الحقوق محفوظة لمهندس الإلكترونيات. صنع بشغف باستخدام React & Gemini AI.
      </div>
    </footer>
  );
};

export default Footer;

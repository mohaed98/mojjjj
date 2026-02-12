
import React from 'react';
import { Skill } from '../types';

const Skills: React.FC = () => {
  const skills: Skill[] = [
    { name: 'PCB Design (Altium/KiCad)', level: 95, category: 'Hardware' },
    { name: 'C/C++ for Embedded', level: 90, category: 'Software' },
    { name: 'Arduino & ESP32 Ecosystem', level: 92, category: 'Hardware' },
    { name: 'Internet of Things (IoT)', level: 85, category: 'Software' },
    { name: 'FPGA & VHDL', level: 75, category: 'Hardware' },
    { name: 'Python for Automation', level: 80, category: 'Software' },
    { name: 'Project Management', level: 85, category: 'Tools' },
    { name: '3D CAD & Prototyping', level: 70, category: 'Tools' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">المهارات التقنية</h2>
        <p className="text-slate-400">مزيج من الخبرات الهاردوير والسوفتوير لتقديم حلول متكاملة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {skills.map((skill, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span className="text-slate-200">{skill.name}</span>
              <span className="text-blue-400">{skill.level}%</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-1000 ease-out"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {['Hardware', 'Software', 'Tools'].map((cat) => (
          <div key={cat} className="p-6 bg-slate-800/40 rounded-xl border border-slate-700 text-center">
            <h3 className="text-xl font-bold text-blue-400 mb-2">{cat === 'Hardware' ? 'العتاد الصلب' : cat === 'Software' ? 'البرمجيات' : 'الأدوات'}</h3>
            <p className="text-slate-400 text-sm">
              {cat === 'Hardware' ? 'تصميم الدوائر المتكاملة واللوحات المطبوعة.' : cat === 'Software' ? 'برمجة النظم المدمجة وتطبيقات الويب للتحكم.' : 'استخدام أفضل الأدوات لضمان جودة المشاريع.'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;

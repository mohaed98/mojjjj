
import React from 'react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: '1',
      title: 'نظام ري ذكي (IoT)',
      description: 'تصميم وبناء نظام ري يعمل بالطاقة الشمسية مع حساسات رطوبة تربة متصلة بالسحابة باستخدام ESP32.',
      image: 'https://picsum.photos/seed/iot1/600/400',
      tags: ['ESP32', 'Sensors', 'AWS IoT', 'Solar'],
    },
    {
      id: '2',
      title: 'لوحة تحكم صناعية',
      description: 'تصميم لوحة PCB متعددة الطبقات للتحكم في المحركات الحثية مع عزل كامل لحماية المتحكم.',
      image: 'https://picsum.photos/seed/pcb1/600/400',
      tags: ['Altium', 'Industry 4.0', 'Power Electronics'],
    },
    {
      id: '3',
      title: 'روبوت استكشافي',
      description: 'روبوت رباعي الأرجل يتحرك باستخدام خوارزميات الاتزان الديناميكي وبرمجة C++ متقدمة.',
      image: 'https://picsum.photos/seed/robot1/600/400',
      tags: ['Robotics', 'C++', 'Kinematics'],
    },
    {
      id: '4',
      title: 'جهاز مراقبة جودة الهواء',
      description: 'جهاز محمول يقيس مستويات CO2 والجسيمات العالقة مع واجهة عرض OLED.',
      image: 'https://picsum.photos/seed/air1/600/400',
      tags: ['Arduino', 'Environment', 'OLED'],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="text-right">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">معرض المشاريع</h2>
          <p className="text-slate-400">نماذج من أعمالي السابقة في مختلف المجالات التقنية</p>
        </div>
        <div className="flex gap-3">
          {['الكل', 'PCB', 'IoT', 'Robotics'].map((filter) => (
            <button key={filter} className="px-4 py-2 text-sm bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 transition-colors">
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300">
            <div className="aspect-video relative overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60"></div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider bg-blue-500/10 text-blue-400 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                {project.description}
              </p>
              <button className="text-blue-400 font-semibold text-sm flex items-center gap-2 hover:text-blue-300 transition-colors">
                عرض التفاصيل 
                <span className="text-lg">←</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;

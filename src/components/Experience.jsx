import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';

const Experience = () => {
  const timelineData = [
    {
      id: 3,
      institution: 'Infinite UNY',
      role: 'Research & Development Staff',
      period: 'Dec 2025 - Now',
      type: 'experience'
    },
    {
      id: 1,
      institution: 'Universitas Negeri Yogyakarta',
      degree: 'Teknologi Informasi',
      period: '2024 - Now',
      type: 'education'
    },
    {
      id: 4,
      institution: 'Home Entertainment Art Studio',
      role: '2D Animation Intern',
      period: 'Oct 2023 - Jan 2024',
      type: 'experience'
    },
    {
      id: 2,
      institution: 'SMK Muhammadiyah Adiwerna',
      degree: 'Animasi',
      period: '2022 - 2024',
      type: 'education'
    }
  ];

  const TimelineItem = ({ item, index }) => {
    const isEducation = item.type === 'education';
    
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className={`relative pl-12 md:pl-0 w-full md:w-1/2 mb-10 md:mb-16 group ${
          isEducation 
            ? 'md:mr-auto md:pr-12 md:text-right' 
            : 'md:ml-auto md:pl-12 md:text-left'
        }`}
      >
        {/* Timeline Line (Mobile override) */}
        <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-white/5 md:hidden group-last:bottom-auto group-last:h-full"></div>

        {/* Subtle Icon Dot (Desktop) */}
        <div className={`hidden md:flex absolute top-6 w-8 h-8 rounded-full items-center justify-center border-4 border-dark-900 ${isEducation ? 'bg-accent-500/20 -right-4' : 'bg-primary-500/20 -left-4'} backdrop-blur-sm z-10`}>
          <div className={`w-2 h-2 rounded-full ${isEducation ? 'bg-accent-500' : 'bg-primary-500'}`}></div>
        </div>
        
        {/* Subtle Icon Dot (Mobile) */}
        <div className={`md:hidden absolute left-4 -translate-x-1/2 top-6 w-8 h-8 rounded-full flex items-center justify-center border-4 border-dark-900 ${isEducation ? 'bg-accent-500/20' : 'bg-primary-500/20'} backdrop-blur-sm z-10`}>
           <div className={`w-2 h-2 rounded-full ${isEducation ? 'bg-accent-500' : 'bg-primary-500'}`}></div>
        </div>

        {/* Linear Content Card */}
        <div className={`bg-white/[0.02] border border-white/5 p-8 rounded-2xl hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 md:w-[90%] ${isEducation ? 'ml-auto text-left md:text-right' : 'mr-auto text-left'}`}>
  
        {/* Label khusus mobile */}
        <div className="md:hidden flex items-center gap-2 mb-2 text-xs font-semibold">
          {isEducation ? (
            <>
              <GraduationCap size={14} className="text-accent-400" />
              <span className="text-accent-400">Education</span>
            </>
          ) : (
            <>
              <Briefcase size={14} className="text-primary-400" />
              <span className="text-primary-400">Experience</span>
            </>
          )}
        </div>

        <div className={`flex flex-col gap-2 ${isEducation ? 'md:items-end' : 'items-start'}`}>
          <span className="text-xs font-mono text-slate-500 tracking-wider">
            {item.period}
          </span>

          <h4 className="text-xl font-bold text-slate-100 tracking-tight mt-1">
            {item.role || item.degree}
          </h4>

          <p className="text-sm font-medium text-slate-400 mt-1 flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${isEducation ? 'bg-accent-500' : 'bg-primary-500'}`}></span>
            {item.institution}
          </p>
        </div>
      </div>
      </motion.div>
    );
  };

  return (
    <section id="experience" className="py-24 bg-dark-900/50 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tighter">
            Experience
          </h2>
          <div className="w-16 h-1 bg-primary-500 mt-6 rounded-full mx-auto opacity-80"></div>
        </motion.div>

        <div className="relative">
          {/* Central Timeline Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-0 w-[1px] bg-white/5 -translate-x-1/2"></div>
          
          <div className="flex flex-col">
            <div className="flex justify-center gap-8 mb-12 hidden md:flex text-slate-300 font-medium text-lg">
               <span className="flex items-center gap-2 text-accent-400"><GraduationCap size={20} /> Education</span>
               <span className="flex items-center gap-2 text-primary-400"><Briefcase size={20} /> Experience</span>
            </div>
            
            {timelineData.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

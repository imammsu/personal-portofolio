import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Download, User, Calendar, MapPin, Phone, Code2 } from 'lucide-react';

const About = () => {
  const details = [
    { label: 'Name', value: 'Muhammad Imam Sudais', icon: <User size={18} /> },
    { label: 'Born', value: '27 May 2006', icon: <Calendar size={18} /> },
    { label: 'Location', value: 'Sleman, DI Yogyakarta', icon: <MapPin size={18} /> },
    { label: 'Phone', value: '+62 851 5486 5541', icon: <Phone size={18} /> },
  ];

  const techStack = [
    'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Python',  'Tailwind CSS', 'React.js', 'Node.js', 'Express.js', 'Hapi.js', 'Laravel', 'REST API',  'MySQL', 'PostgreSQL', 'Supabase', 'Vercel', 'Git', 'Hugging Face', 'IndoBERT', 'PyTorch', 'SpaCy', 'Google Colab' , 'OpenAI' , 'Figma', 
    'Adobe Animate', 'Premiere Pro'
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent-500/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-20 text-center flex flex-col items-center gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tighter">
              About Me
            </h2>
            <div className="w-16 h-1 bg-primary-500 mt-6 rounded-full mx-auto opacity-80"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-stretch">
          {/* Photo Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative w-full max-w-md group p-2 rounded-3xl border border-white/5 bg-white/[0.01]">
              <div className="relative aspect-[4/5] w-full rounded-[1.5rem] overflow-hidden border border-white/10 bg-dark-900 shadow-2xl">
                <img 
                  src="/imam.JPG" 
                  alt="Muhammad Imam Sudais" 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105"
                />
                
                {/* Gradient overlay on image */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent z-10 transition-opacity duration-300"></div>
                
                <div className="absolute bottom-8 left-8 z-20 transition-transform duration-300 group-hover:-translate-y-2">
                  <p className="text-3xl font-bold text-white mb-2">M. Imam Sudais</p>
                  <p className="text-primary-400 font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
                    IT Student @ UNY
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Description & Details Column */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-slate-100 flex items-center gap-3">
                <Code2 className="text-accent-500 h-8 w-8" />
                Who I am & What I do
              </h3>
              
              <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
                <p>
                  As an Information Technology Student at Yogyakarta State University, I have developed a strong foundation in modern web technologies. My current focus is on building full-stack applications using the MERN stack with a high attention to detail and design.
                </p>
              </div>
            </motion.div>

            {/* Details Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {details.map((detail, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 group"
                >
                  <div className="p-2.5 bg-white/[0.03] rounded-lg text-slate-400 group-hover:text-primary-500 transition-colors duration-300">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block mb-1 uppercase tracking-widest font-semibold">{detail.label}</span>
                    <span className="text-slate-200 font-medium text-sm">{detail.value}</span>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Tech Stack */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="text-sm font-semibold text-slate-400 mb-5 uppercase tracking-widest flex items-center gap-4">
                Tech Stack 
                <span className="flex-1 h-[1px] bg-dark-700"></span>
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {techStack.map((tech, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-white/[0.02] border border-white/5 text-slate-300 rounded-full text-xs font-medium transition-all duration-300 hover:text-white hover:border-white/20 hover:bg-white/[0.05] cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex justify-center w-full"
        >
           <a href="/resume.pdf"
            download="CV-Muhammad Imam Sudais.pdf"
            className="group relative inline-flex items-center gap-3 px-8 py-3 bg-dark-800 border border-white/10 hover:border-white/20 hover:bg-dark-700 text-slate-200 font-medium rounded-full transition-all shadow-xl overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2 text-sm">
              <Download size={18} className="group-hover:-translate-y-0.5 transition-transform opacity-70 group-hover:opacity-100" />
              Download Resume
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

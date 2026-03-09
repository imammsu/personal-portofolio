import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Instagram, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tighter">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-primary-500 mx-auto mt-6 rounded-full opacity-80"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left Side: Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 bg-white/[0.01] p-8 md:p-10 rounded-3xl border border-white/5"
          >
            <h3 className="text-2xl font-bold text-slate-100 mb-8 tracking-tight">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-widest">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-5 py-3.5 text-slate-200 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 transition-all font-medium text-sm"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-widest">Message</label>
                <textarea 
                  id="message" 
                  rows="4"
                  className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-5 py-3.5 text-slate-200 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 transition-all font-medium text-sm resize-none"
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary-500 hover:bg-primary-400 text-dark-900 rounded-xl transition-all font-bold shadow-[0_0_20px_rgba(244,211,94,0.15)] hover:shadow-[0_0_30px_rgba(244,211,94,0.3)] mt-2"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>

          {/* Right Side: Let's Connect */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col justify-center"
          >
            <h3 className="text-3xl font-bold text-slate-100 mb-4 tracking-tight">Let's Connect</h3>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed font-light">
              I'm always open to discussing web development projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out through any of the platforms below.
            </p>

            <div className="space-y-4">
              <a href="https://wa.me/6285154865541" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center gap-5 p-4 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/[0.02] transition-all group">
                <div className="w-12 h-12 bg-white/[0.03] rounded-full flex items-center justify-center border border-white/5 group-hover:border-primary-500/30 group-hover:bg-primary-500/10 transition-all">
                  <MessageSquare size={20} className="text-slate-400 group-hover:text-primary-400 transition-colors" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500 mb-1 uppercase tracking-widest font-semibold">WhatsApp</span>
                  <span className="text-slate-200 font-medium text-sm group-hover:text-primary-400 transition-colors">+62 851 5486 5541</span>
                </div>
              </a>

              <a href="mailto:imsdaiss@gmail.com" 
                 className="flex items-center gap-5 p-4 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/[0.02] transition-all group">
                <div className="w-12 h-12 bg-white/[0.03] rounded-full flex items-center justify-center border border-white/5 group-hover:border-primary-500/30 group-hover:bg-primary-500/10 transition-all">
                  <Mail size={20} className="text-slate-400 group-hover:text-primary-400 transition-colors" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500 mb-1 uppercase tracking-widest font-semibold">Email</span>
                   <span className="text-slate-200 font-medium text-sm group-hover:text-primary-400 transition-colors">@imsdaiss@gmail.com</span>
                </div>
              </a>

              <a href="https://linkedin.com/in/imamsu" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-5 p-4 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/[0.02] transition-all group">
                <div className="w-12 h-12 bg-white/[0.03] rounded-full flex items-center justify-center border border-white/5 group-hover:border-primary-500/30 group-hover:bg-primary-500/10 transition-all">
                  <Linkedin size={20} className="text-slate-400 group-hover:text-primary-400 transition-colors" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500 mb-1 uppercase tracking-widest font-semibold">LinkedIn</span>
                  <span className="text-slate-200 font-medium text-sm group-hover:text-primary-400 transition-colors">imamsu</span>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

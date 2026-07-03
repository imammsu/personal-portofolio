import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(0);
  const PER_PAGE = 6;

  const categories = ['All', '2D Animation', 'Web Development', 'UI/UX', 'Video Editing'];

  const projects = [
    {
      id: 1,
      title: 'Es Teh Kasir Dashboard',
      category: 'Web Development',
      description: 'A comprehensive admin dashboard for cashiers to manage products, inventory, and real-time sales analytics.',
      image: '/esteh.png',
      tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'Tailwind'],
      link: 'https://es-teh-dashboard-fuzzmam66802-1t1jr17s.leapcell.dev'
    },
    {
      id: 2,
      title: 'Toilet Umum',
      category: '2D Animation',
      description: 'A creative 3-minute narrative 2D short film exploring unique storytelling through visual character animation.',
      image: '/toilet.png',
      tags: ['Adobe Animate', 'Premiere Pro', 'Clip Studio Paint'],
      link: 'https://drive.google.com/file/d/15_g9gmfI3H2iD6i3EzCk0LPzCdhEP3or/view?usp=sharing'
    },
    {
      id: 3,
      title: 'ADAGUNA: Dashboard Monitoring Cuaca',
      category: 'UI/UX',
      description: 'A high-fidelity user interface design focused on data visualization for real-time weather monitoring systems.',
      image: '/adaguna.png',
      tags: ['Figma'],
      link: 'https://www.figma.com/proto/xzMqBFfULhB25DppRdXL7W/Untitled?node-id=4-1163&p=f&t=ixfXacYXOd1sQm3r-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A1163&show-proto-sidebar=1#'
    },
    {
      id: 4,
      title: 'Portalis Web: Event Creator Web',
      category: 'Web Development',
      description: 'A platform for creators to organize, manage, and promote events.',
      image: '/portalis.png',
      tags: ['Laravel', 'PostgreSQL', 'Tailwind'],
      link: 'https://portalisweb.vercel.app/'
    },
    {
      id: 5,
      title: 'Video Penyambutan Maba PKKMB FT UNY 2025',
      category: 'Video Editing',
      description: 'Official welcoming video for new students of the Faculty of Engineering, UNY 2025.',
      image: '/pkkmb.jpeg',
      tags: ['Premiere Pro', 'After Effects'],
      link: 'https://youtu.be/yrnFzgVy1JI?si=HBsOILEgTP1Je-UM#'
    },
    {
      id: 6,
      title: 'To-Do List Web',
      category: 'Web Development',
      description: 'A functional task management app featuring local storage persistence',
      image: '/todo.png',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://todo-list-1825.netlify.app/'
    },
    {
      id: 7,
      title: 'Tune Memory Game Website',
      category: 'Web Development',
      description: 'An interactive browser-based memory game that challenges users to match patterns and sounds.',
      image: '/tune.png',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://tune-memory-game.netlify.app'
    },
    {
      id: 8,
      title: 'Notes Web',
      category: 'Web Development',
      description: 'A simple and responsive web application for creating, editing, and deleting personal digital notes.',
      image: '/notes.png',
      tags: ['React', 'Tailwind'],
      link: 'https://notes-app-ten-snowy-21.vercel.app/'
    },
    {
      id: 9,
      title: 'Bookshelf Web',
      category: 'Web Development',
      description: 'A digital library management system to organize reading lists, including "Finished" and "Unfinished" categories.',
      image: '/bookshelf.png',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://bookshelf-111.netlify.app/'
    },
    {
      id: 10,
      title: 'Server Throughput Optimizer',
      category: 'Web Development',
      description: 'numerical analysis web app that uses cubic regression and the Newton-Raphson method to determine the optimal active connections for maximum server performance.',
      image: '/server.png',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://optimasi-server-newton-rhapson.vercel.app/'
    },
    {
      id: 11,
      title: 'Rekomendasi Itinerary Wisata Yogyakarta Algoritma Greedy',
      category: 'Web Development',
      description: 'Web application that implements the Greedy ASP (Algorithm) to provide optimized tourist destination recommendations in Yogyakarta based on specific user preferences.',
      image: '/server.png',
      tags: ['React.js', 'CSS', 'JavaScript'],
      link: 'https://rekomendasi-wisata.vercel.app/'
    }
  ];


  const handleFilter = (category) => {
    setFilter(category);
    setPage(0); // reset ke halaman pertama
  };


  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const totalPages = Math.ceil(filteredProjects.length / PER_PAGE);
  const visibleProjects = filteredProjects.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
  
  return (
    <section id="portfolio" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tighter">
            My Portfolio
          </h2>
          <div className="w-16 h-1 bg-primary-500 mx-auto mt-6 rounded-full opacity-80"></div>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleFilter(category)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border ${
                filter === category 
                  ? 'bg-primary-500 text-dark-900 border-primary-500 shadow-[0_0_15px_rgba(244,211,94,0.3)]' 
                  : 'bg-white/[0.02] text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden group hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300"
              >
                {/* Image Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-dark-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <a href={project.link} className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-dark-900 scale-0 group-hover:scale-100 transition-transform duration-300 delay-100 shadow-lg cursor-pointer">
                      {project.category.includes('Animation') || project.category.includes('Video') ? <Play fill="currentColor" size={20} className="ml-1" /> : <ExternalLink size={20} />}
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-[10px] font-mono tracking-widest text-primary-400 mb-3 block uppercase">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-100 tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 bg-white/[0.03] text-slate-400 rounded-md border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={() => setPage(p => p - 1)}
              disabled={page === 0}
              className="px-5 py-2 rounded-full text-xs font-semibold border border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ← Prev
            </button>

            <span className="text-xs text-slate-500 font-mono">
              {page + 1} / {totalPages}
            </span>

            <button
              onClick={() => setPage(p => p + 1)}
              disabled={page === totalPages - 1}
              className="px-5 py-2 rounded-full text-xs font-semibold border border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;

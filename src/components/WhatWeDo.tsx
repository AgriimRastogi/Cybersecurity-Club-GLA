import { motion } from 'framer-motion';
import { Flag, Code2, Microscope, Users, BookOpen, Laptop } from 'lucide-react';

export default function WhatWeDo() {
  const activities = [
    {
      title: 'Competitive CTFs',
      icon: <Flag className="w-6 h-6" />,
      desc: 'Weekly participation in global Capture The Flag competitions. Ranked top 50 globally on CTFtime.',
    },
    {
      title: 'Security Research',
      icon: <Microscope className="w-6 h-6" />,
      desc: 'Independent and academic research focusing on vulnerability discovery, zero-days, and modern cryptography.',
    },
    {
      title: 'Engineering Projects',
      icon: <Code2 className="w-6 h-6" />,
      desc: 'Building open-source security tools, custom infrastructure, and defensive software systems.',
    },
    {
      title: 'Technical Workshops',
      icon: <Laptop className="w-6 h-6" />,
      desc: 'Deep-dive sessions on reverse engineering, binary exploitation, web security, and forensics.',
    },
    {
      title: 'Study Groups',
      icon: <BookOpen className="w-6 h-6" />,
      desc: 'Collaborative preparation for industry certifications like OSCP, OSWE, and OSEP.',
    },
    {
      title: 'Community Building',
      icon: <Users className="w-6 h-6" />,
      desc: 'Networking events, guest lectures from industry leaders, and annual hackathon organizing.',
    },
  ];

  return (
    <section className="py-32 relative border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our <span className="text-gradient">Operations.</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed font-light">
              We operate at the bleeding edge of security. Our activities are designed to push members past theoretical knowledge into practical, real-world execution.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group relative p-8 rounded-3xl glass-panel overflow-hidden hover:bg-white/5 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-text-muted group-hover:text-primary transition-colors mb-6 border border-white/10 group-hover:border-primary/30">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:translate-x-1 transition-transform duration-300">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck } from 'lucide-react';

export default function About() {
  const cards = [
    {
      title: 'Our Mission',
      icon: <Target className="w-8 h-8 text-primary" />,
      desc: 'To cultivate a culture of elite technical proficiency and ethical responsibility. We empower students to deeply understand systems in order to secure them against modern threats.',
    },
    {
      title: 'Our Vision',
      icon: <Eye className="w-8 h-8 text-accent" />,
      desc: 'To be the most prestigious university-led cybersecurity collective globally, recognized for groundbreaking research, top-tier CTF performance, and producing industry leaders.',
    },
    {
      title: 'Core Values',
      icon: <ShieldCheck className="w-8 h-8 text-white" />,
      desc: 'Intellectual curiosity, uncompromised ethics, relentless persistence, and community collaboration. We believe in knowledge sharing and technical excellence without ego.',
    },
  ];

  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Redefining</span> Excellence.
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed">
            We are more than just a club. We are a rigorous academic and practical training ground for the next generation of security researchers and engineers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-10 rounded-3xl flex flex-col items-start text-left group"
            >
              <div className="p-4 rounded-2xl bg-white/5 mb-6 group-hover:bg-primary/10 transition-colors duration-300">
                {card.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">{card.title}</h3>
              <p className="text-text-muted leading-relaxed font-light">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

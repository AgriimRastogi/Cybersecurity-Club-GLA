import { motion } from 'framer-motion';
import { Cpu, Network, Shield, Zap } from 'lucide-react';

export default function WhyJoin() {
  const benefits = [
    {
      title: 'Elite Network',
      icon: <Network className="w-6 h-6 text-primary" />,
      desc: 'Connect with industry professionals, alumni at top tech firms, and brilliant peers.',
    },
    {
      title: 'Real-World Experience',
      icon: <Cpu className="w-6 h-6 text-accent" />,
      desc: 'Hands-on experience with enterprise-grade infrastructure and live defense simulations.',
    },
    {
      title: 'Exclusive Resources',
      icon: <Shield className="w-6 h-6 text-white" />,
      desc: 'Access to premium learning platforms, specialized hardware, and proprietary tooling.',
    },
    {
      title: 'Career Acceleration',
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      desc: 'Direct recruitment pipelines, resume reviews, and interview prep for top tier security roles.',
    },
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Why <span className="text-gradient">Join Us.</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed font-light">
            We invest heavily in our members. In return, we expect dedication, integrity, and a relentless pursuit of technical excellence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl flex gap-6 items-start group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-white/20 transition-colors">
                {benefit.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed font-light">
                  {benefit.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

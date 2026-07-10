import { motion } from 'framer-motion';
import ToBeConfirmed from '../components/ToBeConfirmed';

export default function Join() {
  return (
    <section className="py-20 relative bg-background min-h-[calc(100vh-10rem)] flex flex-col items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Join The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Collective.</span>
          </h2>
          <p className="text-lg text-text-muted max-w-2xl font-light">
            Recruitment form integration pending backend synchronization.
          </p>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full h-[400px]"
        >
          <ToBeConfirmed label="FORM INTEGRATION PENDING" className="h-full w-full" />
        </motion.div>
      </div>
    </section>
  );
}

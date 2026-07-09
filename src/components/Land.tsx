import { motion } from 'framer-motion';
import PlaceholderImage from './PlaceholderImage';
import { useScrollReveal, fadeUpVariants, fadeInVariants } from '../hooks/useScrollReveal';

export default function Land() {
  const { ref, inView } = useScrollReveal(0.1);

  return (
    <section className="relative overflow-hidden bg-black">
      {/* Background image */}
      <div ref={ref} className="relative h-[85vh] md:h-screen">
        <motion.div
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={inView ? { opacity: 0.7, scale: 1 } : { opacity: 0, scale: 1.06 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <PlaceholderImage
            className="absolute inset-0 w-full h-full"
            aspectRatio="auto"
            label="Land"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

        {/* Content */}
        <div className="absolute inset-0 max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col justify-between py-16">
          {/* Top info bar */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeInVariants}
            custom={0.3}
          >
            <p className="text-white/40 text-xs leading-relaxed max-w-[220px]">
              The main idea is to give visitors a clear understanding of Deco's projects in residential, commercial, and warehouse spaces.
            </p>
          </motion.div>

          {/* Bottom section */}
          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0.5}
          >
            <div>
              <p className="text-white/50 text-xs tracking-[0.2em] uppercase mb-4">
                We strategically choose locations that ensure sustainable development
              </p>
            </div>

            {/* Circle CTA */}
            <div className="flex-shrink-0">
              <motion.a
                href="#contact"
                className="btn-circle btn-circle-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                Learn<br />More
              </motion.a>
            </div>
          </motion.div>

          {/* Big LAND text at bottom */}
          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-[clamp(5rem,18vw,16rem)] text-white leading-none"
              initial={{ y: '100%', opacity: 0 }}
              animate={inView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              Land
            </motion.h2>
          </div>
        </div>

        {/* Section number */}
        <motion.span
          className="absolute top-16 right-10 text-white/20 text-[10px] tracking-widest"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          03
        </motion.span>
      </div>
    </section>
  );
}

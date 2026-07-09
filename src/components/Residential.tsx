import { motion } from 'framer-motion';
import LiquidImage from './LiquidImage';
import { useScrollReveal, fadeUpVariants, slideLeftVariants, slideRightVariants } from '../hooks/useScrollReveal';

import mainImg from '../assets/image/aalo-lens-JAC8RFKgTlU-unsplash.jpg';
import prev1 from '../assets/image/haberdoedas-OWUAASBRsyY-unsplash.jpg';
import prev2 from '../assets/image/puscas-adryan-rq_E0Rm5QQQ-unsplash.jpg';

export default function Residential() {
  const { ref: headerRef, inView: headerInView } = useScrollReveal();
  const { ref: headlineRef, inView: headlineInView } = useScrollReveal();
  const { ref: gridRef, inView: gridInView } = useScrollReveal(0.1);
  const { ref: captionRef, inView: captionInView } = useScrollReveal();

  return (
    <section id="projects" className="py-24 md:py-32 bg-white border-t border-black/5">
      <div className="w-full mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div ref={headerRef} className="grid grid-cols-1 md:grid-cols-12 mb-12 md:mb-16">
          <motion.div
            className="md:col-span-3"
            initial="hidden"
            animate={headerInView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0}
          >
            <p className="section-label mb-2">Deco</p>
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-none">Residential</h2>
          </motion.div>
          <motion.div
            className="md:col-span-4 md:col-start-5 mt-4 md:mt-0 flex flex-col justify-end"
            initial="hidden"
            animate={headerInView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0.15}
          >
            <p className="text-xs text-neutral-500 leading-relaxed max-w-xs">
              Create comfortable and stylish homes where people can develop and enjoy their everyday living.
            </p>
          </motion.div>
          <motion.div
            className="md:col-span-4 md:col-start-9 mt-4 md:mt-0 flex flex-col justify-end"
            initial="hidden"
            animate={headerInView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0.25}
          >
            <p className="text-xs text-neutral-500 leading-relaxed max-w-xs">
              Others see land; we see limitless possibilities.
            </p>
          </motion.div>
        </div>

        {/* Building Possibilities headline */}
        <div ref={headlineRef} className="mb-12 overflow-hidden">
          <motion.h3
            className="font-display text-[clamp(3rem,9vw,8rem)] leading-none text-black text-right"
            initial="hidden"
            animate={headlineInView ? 'visible' : 'hidden'}
            variants={slideRightVariants}
            custom={0}
          >
            Building<br />Possibilities
          </motion.h3>
        </div>

        {/* Project Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
          {/* Large main image — liquid hover distortion */}
          <motion.div
            className="md:col-span-7 relative"
            initial="hidden"
            animate={gridInView ? 'visible' : 'hidden'}
            variants={slideLeftVariants}
            custom={0}
          >
            <LiquidImage
              src={mainImg}
              alt="Residential main"
              className="w-full"
              intensity={18}
            />
            <span className="absolute top-3 right-3 text-[10px] text-white/60 tracking-widest z-10">01</span>
          </motion.div>

          {/* Right column */}
          <motion.div
            className="md:col-span-5 grid grid-cols-1 gap-4"
            initial="hidden"
            animate={gridInView ? 'visible' : 'hidden'}
            variants={slideRightVariants}
            custom={0.15}
          >
            <LiquidImage
              src={prev1}
              alt="Residential detail 1"
              className="w-full h-80"
              intensity={20}
            />

            {/* Circle CTA */}
            <div className="flex items-center justify-center py-2">
              <motion.a
                href="#contact"
                className="btn-circle"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                Learn<br />More
              </motion.a>
            </div>

            <LiquidImage
              src={prev2}
              alt="Residential detail 2"
              className="w-full h-80"
              intensity={20}
            />
          </motion.div>
        </div>

        {/* Caption */}
        <div ref={captionRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <motion.div
            initial="hidden"
            animate={captionInView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0}
          >
            <p className="section-label mb-2">Deco</p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              We create more than just homes—we build vibrant, future-ready communities that blend comfort, convenience, and contemporary design.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import LiquidImage from './LiquidImage';
import { useScrollReveal, fadeUpVariants, slideLeftVariants, slideRightVariants, fadeInVariants } from '../hooks/useScrollReveal';

import top from '../assets/image/bilal-mansuri-EE0DOgXztcY-unsplash.jpg';
import left from '../assets/image/kam-idris-hYb7kbu4x7E-unsplash.jpg';
import right from '../assets/image/spacejoy-9M66C_w_ToM-unsplash.jpg';
import center from '../assets/image/spacejoy-YqFz7UMm8qE-unsplash.jpg';

const values = [
  {
    id: 'land',
    title: 'Land',
    description:
      "Land is central to Deco's vision. We strategically select prime locations considering accessibility, sustainability, and community impact.",
  },
  {
    id: 'legacy',
    title: 'Legacy',
    description:
      'Creating enduring value that stands the test of time; a true mark of success is longevity.',
  },
  {
    id: 'design',
    title: 'Design',
    description:
      "A fusion of aesthetics and functionality. Great architecture is not just about visual appeal—it's about creating spaces that enhance everyday life.",
  },
  {
    id: 'progress',
    title: 'Progress',
    description:
      'Pioneering innovation for future developments. At Deco, we believe in continuous evolution.',
  },
];

export default function About() {
  const { ref: row1Ref, inView: row1InView } = useScrollReveal(0.1);
  const { ref: row2Ref, inView: row2InView } = useScrollReveal(0.1);

  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="w-full mx-auto px-6 md:px-10">

        {/* Row 1 — Left image + headline + right image */}
        <div ref={row1Ref} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 mb-10 md:mb-2">
          {/* Left image */}
          <motion.div
            className="md:col-span-4 md:col-start-1 md:row-start-1"
            initial="hidden"
            animate={row1InView ? 'visible' : 'hidden'}
            variants={slideLeftVariants}
            custom={0}
          >
            <LiquidImage src={top} alt="Land" className="w-full h-[300px]" intensity={16} />
            <p className="section-label mt-3">Land</p>
            <p className="text-xs text-neutral-500 mt-1 max-w-[220px] leading-relaxed">{values[0].description}</p>
          </motion.div>

          {/* Center headline */}
          <motion.div
            className="md:col-span-7 md:col-start-5 md:row-start-1 flex flex-col justify-center md:pl-6 -mt-24"
            initial="hidden"
            animate={row1InView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0.1}
          >
            <p className="section-label mb-0">About</p>
            <h2 className="font-display text-[clamp(3rem,6vw,7rem)] text-black leading-none">
              We Don't Just<br />Build
            </h2>
            <p className="text-sm text-neutral-400 mt-4 max-w-xs leading-relaxed">
              That transform lives
            </p>
          </motion.div>

          {/* Right top image */}
          <motion.div
            className="md:col-span-4 md:col-start-9 md:row-start-1 md:mt-24 hidden md:block"
            initial="hidden"
            animate={row1InView ? 'visible' : 'hidden'}
            variants={slideRightVariants}
            custom={0.2}
          >
            <LiquidImage src={center} alt="Legacy" className="w-full h-[400px] pt-32" intensity={16} />
            <p className="section-label mt-3">Legacy</p>
            <p className="text-xs text-neutral-500 mt-1 max-w-[220px] leading-relaxed">{values[1].description}</p>
          </motion.div>
        </div>

        {/* Row 2 — Left design image + headline + right progress image */}
        <div ref={row2Ref} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0">
          {/* Left design image */}
          <motion.div
            className="md:col-span-4 md:col-start-1 md:row-start-1 md:mt-8"
            initial="hidden"
            animate={row2InView ? 'visible' : 'hidden'}
            variants={slideLeftVariants}
            custom={0}
          >
            <LiquidImage src={left} alt="Design" className="w-full h-[300px]" intensity={16} />
            <p className="section-label mt-3">Design</p>
            <p className="text-xs text-neutral-500 mt-1 max-w-[220px] leading-relaxed">{values[2].description}</p>
          </motion.div>

          {/* Center headline */}
          <motion.div
            className="md:col-span-6 md:col-start-6 md:row-start-1 flex flex-col justify-center md:pl-6"
            initial="hidden"
            animate={row2InView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0.1}
          >
            <h2 className="font-display text-[clamp(3rem,6vw,7rem)] text-black leading-none">
              We Create<br />Spaces
            </h2>
          </motion.div>

          {/* Right progress image */}
          <motion.div
            className="md:col-span-8 md:col-start-6 hidden md:block"
            initial="hidden"
            animate={row2InView ? 'visible' : 'hidden'}
            variants={slideRightVariants}
            custom={0.2}
          >
            <LiquidImage src={right} alt="Progress" className="w-full h-[400px]" intensity={16} />
            <p className="section-label mt-3">Progress</p>
            <p className="text-xs text-neutral-500 mt-1 max-w-[220px] leading-relaxed">{values[3].description}</p>
          </motion.div>
        </div>

        {/* Mobile: show all value cards */}
        <div className="grid grid-cols-2 gap-4 mt-12 md:hidden">
          {values.slice(1).map((v, i) => (
            <motion.div
              key={v.id}
              initial="hidden"
              animate={row2InView ? 'visible' : 'hidden'}
              variants={fadeUpVariants}
              custom={i * 0.1}
            >
              <div className="skeleton-shimmer w-full" style={{ aspectRatio: '4/3' }} />
              <p className="section-label mt-2">{v.title}</p>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

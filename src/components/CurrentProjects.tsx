import { motion } from 'framer-motion';
import PlaceholderImage from './PlaceholderImage';
import { useScrollReveal, fadeUpVariants, revealEase, staggerContainer } from '../hooks/useScrollReveal';

const projects = [
  {
    id: 'avenue-iv',
    title: 'Avenue IV',
    description: 'A shopping and entertainment hub that combines style, comfort and functionality.',
    number: '01',
  },
  {
    id: 'Deco-square',
    title: 'Deco Square',
    description: 'Six projects that change the landscape, but also set new standards for residential and commercial spaces.',
    number: '02',
  },
];

export default function CurrentProjects() {
  const { ref: headerRef, inView: headerInView } = useScrollReveal();
  const { ref: gridRef, inView: gridInView } = useScrollReveal(0.1);

  return (
    <section className="py-24 md:py-32 bg-white border-t border-black/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div ref={headerRef} className="flex items-end justify-between mb-12 md:mb-16">
          <motion.h2
            className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none"
            initial="hidden"
            animate={headerInView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0}
          >
            Current<br />Projects
          </motion.h2>
          <motion.span
            className="section-label self-start"
            initial="hidden"
            animate={headerInView ? 'visible' : 'hidden'}
            variants={fadeUpVariants}
            custom={0.15}
          >
            02
          </motion.span>
        </div>

        {/* Projects Grid */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className="group"
              variants={fadeUpVariants}
              custom={i * 0.15}
            >
              {/* Image with circle CTA overlay */}
              <div className="relative overflow-hidden">
                <motion.div
                  className="w-full"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5, ease: revealEase }}
                >
                  <PlaceholderImage aspectRatio="4/3" label={project.title} />
                </motion.div>
                {/* Hover circle */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.a
                    href="#"
                    className="btn-circle-white btn-circle"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn<br />More
                  </motion.a>
                </div>
              </div>

              {/* Project Info */}
              <div className="mt-4 grid grid-cols-[1fr_auto] items-start gap-4">
                <div>
                  <h3 className="font-display text-[clamp(1.25rem,3vw,2rem)] leading-none mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed max-w-xs">
                    {project.description}
                  </p>
                </div>
                {/* Navigation arrows */}
                <div className="flex gap-2 mt-1">
                  <motion.button
                    className="w-8 h-8 border border-black/20 flex items-center justify-center"
                    aria-label="Previous"
                    whileHover={{ borderColor: '#111', backgroundColor: '#111', color: '#fff' }}
                    transition={{ duration: 0.2 }}
                  >
                    ←
                  </motion.button>
                  <motion.button
                    className="w-8 h-8 border border-black/20 flex items-center justify-center"
                    aria-label="Next"
                    whileHover={{ borderColor: '#111', backgroundColor: '#111', color: '#fff' }}
                    transition={{ duration: 0.2 }}
                  >
                    →
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { useScrollReveal, fadeUpVariants, staggerContainer } from '../hooks/useScrollReveal';

export default function Footer() {
  const { ref, inView } = useScrollReveal(0.1);

  return (
    <motion.footer
      id="contact"
      className="bg-white border-t border-black/10 py-12 md:py-16"
      ref={ref}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-10"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Brand */}
          <motion.div className="md:col-span-2" variants={fadeUpVariants} custom={0}>
            <p className="text-xs tracking-[0.25em] uppercase font-semibold mb-4">Deco</p>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-xs">
              Building possibilities through innovation, sustainability, and progress.{' '}
              We create spaces that transform lives.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div variants={fadeUpVariants} custom={0.1}>
            <p className="section-label mb-4">Pages</p>
            <ul className="space-y-2">
              {['Home', 'About', 'Projects', 'Contact'].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="text-xs text-neutral-500 hover:text-black transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div variants={fadeUpVariants} custom={0.2}>
            <p className="section-label mb-4">Follow</p>
            <ul className="space-y-2">
              {['Instagram', 'Facebook', 'LinkedIn', 'Youtube'].map((s) => (
                <li key={s}>
                  <motion.a
                    href="#"
                    className="text-xs text-neutral-500 inline-block"
                    whileHover={{ color: '#111', x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {s}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="mt-12 pt-6 border-t border-black/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-[10px] text-neutral-400 tracking-wide">© 2025 Deco. All rights reserved.</p>
          <p className="text-[10px] text-neutral-400 tracking-widest uppercase">Website 2025</p>
        </motion.div>
      </div>
    </motion.footer>
  );
}

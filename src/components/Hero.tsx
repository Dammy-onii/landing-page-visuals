'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, type Variants } from 'framer-motion';
import headImg from '../assets/image/spacejoy-9M66C_w_ToM-unsplash.jpg';
import { revealEase } from '../hooks/useScrollReveal';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse position for 3D parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for the 3D tilt — gentle, cinematic
  const springConfig = { damping: 40, stiffness: 80 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [1.5, -1.5]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2.5, 2.5]), springConfig);

  // Parallax layers — subtle depth separation
  const imgX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);
  const imgY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-3, 3]), springConfig);
  const textX = useSpring(useTransform(mouseX, [-0.5, 0.5], [3, -3]), springConfig);
  const textY = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), springConfig);
  const tagsX = useSpring(useTransform(mouseX, [-0.5, 0.5], [4, -4]), springConfig);
  const tagsY = useSpring(useTransform(mouseY, [-0.5, 0.5], [2.5, -2.5]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Stagger variants for the text content
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.4 },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: revealEase } },
  };

  const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1, ease: 'easeOut' } },
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* 3D Perspective wrapper */}
      <div
        ref={containerRef}
        className="relative w-full h-screen"
        style={{ perspective: '1200px', perspectiveOrigin: '50% 50%' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* 3D Tilt container */}
        <motion.div
          className="relative w-full h-full"
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        >
          {/* Hero Image — deepest layer (moves most) */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            style={{ x: imgX, y: imgY, scale: 1.08 }}
          >
            <motion.img
              src={headImg}
              className="absolute inset-0 w-full h-full object-cover"
              alt="Architecture"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1.08 }}
              transition={{ duration: 1.4, ease: revealEase }}
            />
          </motion.div>

          {/* Subtle vignette overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.35) 100%)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.3 }}
          />

          {/* Hero Content — floats above image */}
          <motion.div
            className="absolute top-18 flex flex-col justify-end px-6 md:px-10 pb-16 w-full mx-auto"
            style={{ x: textX, y: textY, translateZ: 40 }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Sub-tags layer — floats even further */}
            <motion.div
              className="flex gap-6 mb-6"
              style={{ x: tagsX, y: tagsY }}
              variants={fadeIn}
            >
              {['Innovation', 'Sustainability', 'Progress'].map((tag) => (
                <motion.span
                  key={tag}
                  className="text-white/70 text-[10px] tracking-[0.2em] uppercase"
                  whileHover={{ color: 'rgba(255,255,255,1)', letterSpacing: '0.28em' }}
                  transition={{ duration: 0.2 }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            {/* Headline */}
            <div className="overflow-hidden">
              <motion.h1
                className="font-display text-white text-[clamp(3.5rem,5vw,10rem)] leading-none mb-6"
                variants={fadeUp}
              >
                Building<br />Possibilities
              </motion.h1>
            </div>

            {/* Sub-copy */}
            <motion.div
              className="flex flex-col md:flex-row md:items-end justify-between gap-6"
              variants={fadeUp}
            >
              <p className="text-white/70 text-sm max-w-xs leading-relaxed">
                We dream of the perfect space to call your own.<br />
                Let's create your place to live, business and develop together.
              </p>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'LinkedIn', 'Youtube'].map((s) => (
                  <motion.a
                    key={s}
                    href="#"
                    className="text-white/50 text-[9px] tracking-[0.15em] uppercase"
                    whileHover={{ color: 'rgba(255,255,255,1)' }}
                    transition={{ duration: 0.2 }}
                  >
                    {s}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            <span className="text-white/40 text-[9px] tracking-[0.25em] uppercase">Scroll</span>
            <motion.div
              className="w-px h-8 bg-white/30 origin-top"
              animate={{ scaleY: [0, 1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

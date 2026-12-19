import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { GraduationCap, Sparkles } from 'lucide-react';

export function GlobalBackground() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const gridY = useTransform(scrollY, [0, 2000], [0, -85]);
  const orbY = useTransform(scrollY, [0, 2000], [0, 110]);
  const capY = useTransform(scrollY, [0, 2000], [0, -140]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#F7F4FB]"
    >
      {/* Brighter Centre Spotlight with Softer Lavender Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 62% at 50% 35%, rgba(255, 255, 255, 0.94) 0%, rgba(240, 234, 248, 0.72) 55%, rgba(247, 244, 251, 1) 100%)',
        }}
      />

      {/* Visible Animated Lavender Grid */}
      <motion.div
        style={prefersReduced ? undefined : { y: gridY }}
        className="absolute -inset-24 wc-editorial-grid"
      />

      {/* Soft Lavender Ambient Orbs */}
      <motion.div
        style={prefersReduced ? undefined : { y: orbY }}
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 28, 0], scale: [1, 1.06, 1], opacity: [0.55, 0.75, 0.55] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-1/4 w-[440px] h-[440px] rounded-full bg-[#E9E0F3] blur-3xl"
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, -24, 0], y: [0, 18, 0], opacity: [0.45, 0.65, 0.45] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 right-1/5 w-[400px] h-[400px] rounded-full bg-[#F0EAF8] blur-3xl"
      />

      {/* Floating 3D-style Graduation Cap & Academic Sparkles */}
      <motion.div
        style={prefersReduced ? undefined : { y: capY, perspective: 600 }}
        animate={
          prefersReduced
            ? undefined
            : {
                y: [0, -14, 0],
                rotateY: [0, 18, 0, -18, 0],
                rotateZ: [-4, 4, -4],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-28 right-[8%] opacity-25 text-[#9677B4]"
      >
        <GraduationCap className="w-12 h-12" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { y: [0, 10, 0], opacity: [0.2, 0.4, 0.2], scale: [0.95, 1.08, 0.95] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[42%] left-[5%] text-[#9677B4]"
      >
        <Sparkles className="w-7 h-7" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { y: [0, -10, 0], opacity: [0.18, 0.35, 0.18] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-[18%] right-[6%] text-[#B69ACF]"
      >
        <Sparkles className="w-6 h-6" strokeWidth={1.5} />
      </motion.div>
    </div>
  );
}

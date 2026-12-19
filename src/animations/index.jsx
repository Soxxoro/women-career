import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

// 0A. PAGE TRANSITION (250-400ms smooth route transition)
export function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.995 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.995 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

// 0B. SCROLL REVEAL (whileInView)
export function ScrollReveal({ children, className = '', delay = 0 }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 0C. STAGGER CONTAINER & ITEM
export function StaggerContainer({ children, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.07 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 0D. ANIMATED CARD (Hover lift, deeper shadow, subtle border, tap feedback)
export function AnimatedCard({ children, className = '', onClick }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      onClick={onClick}
      whileHover={
        prefersReduced
          ? undefined
          : {
              y: -4,
              boxShadow: '0 20px 36px -12px rgba(85, 38, 61, 0.16)',
            }
      }
      whileTap={prefersReduced || !onClick ? undefined : { scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`transition-colors duration-200 ${className}`}
    >
      {children}
    </motion.div>
  );
}

// 0E. WORD-BY-WORD TEXT REVEAL
export function WordReveal({ text = '', className = '', delay = 0 }) {
  const prefersReduced = useReducedMotion();
  const words = String(text).split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.045, delayChildren: delay },
        },
      }}
      className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

// 0F. STAGGERED GRID REVEAL
export function StaggeredGridReveal({ children, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.06 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 1. DARK-MODE WIPE (handled via ThemeContext + overlay clip-path)
export function DarkModeWipeOverlay({ isWiping, origin, targetTheme }) {
  const prefersReduced = useReducedMotion();
  if (!isWiping || prefersReduced) return null;

  return (
    <motion.div
      initial={{
        clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`,
        opacity: 0.95,
      }}
      animate={{
        clipPath: `circle(180vmax at ${origin.x}px ${origin.y}px)`,
        opacity: 0,
      }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{
        backgroundColor: targetTheme === 'dark' ? '#1A1116' : '#FAF5EF',
      }}
    />
  );
}

// 2. NUMBER ODOMETER (each digit rolls independently)
function OdometerDigit({ digit }) {
  const prefersReduced = useReducedMotion();
  if (isNaN(Number(digit))) {
    return <span>{digit}</span>;
  }
  const num = Number(digit);
  if (prefersReduced) {
    return <span className="inline-block">{num}</span>;
  }
  return (
    <span className="inline-block h-[1.15em] overflow-hidden relative align-bottom">
      <motion.span
        key={num}
        initial={{ y: '100%' }}
        animate={{ y: `-${num * 10}%` }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col leading-[1.15em]"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="h-[1.15em] flex items-center justify-center">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function NumberOdometer({ value, className = '' }) {
  const str = String(value);
  return (
    <span className={`font-metrics inline-flex items-baseline ${className}`}>
      {str.split('').map((ch, idx) => (
        <OdometerDigit key={`${idx}-${ch}`} digit={ch} />
      ))}
    </span>
  );
}

// 3. TEXT DECODE (characters scramble and resolve)
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export function TextDecode({ text, className = '', trigger = true }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!trigger || prefersReduced) {
      setDisplay(text);
      return;
    }
    let frame = 0;
    const totalFrames = Math.min(24, Math.max(12, text.length));
    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * text.length);
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < resolvedCount) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 32);
    return () => clearInterval(interval);
  }, [text, trigger, prefersReduced]);

  return <span className={className}>{display}</span>;
}

// 4. DRAG LIFT
export function DragLiftCard({ children, className = '' }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      drag={!prefersReduced}
      dragSnapToOrigin
      dragElastic={0.18}
      whileDrag={{
        scale: 1.03,
        boxShadow: '0 24px 48px -12px rgba(85, 38, 61, 0.28)',
        zIndex: 30,
        cursor: 'grabbing',
      }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`cursor-grab ${className}`}
    >
      {children}
    </motion.div>
  );
}

// 5. AVATAR FAN-OUT
export function AvatarFanOut({ avatars = [], max = 5 }) {
  const [hovered, setHovered] = useState(false);
  const items = avatars.slice(0, max);

  return (
    <div
      className="flex items-center py-1 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {items.map((av, idx) => {
        const mid = (items.length - 1) / 2;
        const offset = idx - mid;
        return (
          <motion.div
            key={av.name || idx}
            animate={{
              x: hovered ? offset * 14 : idx * -10,
              rotate: hovered ? offset * 6 : 0,
              scale: hovered ? 1.08 : 1,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="relative w-10 h-10 rounded-full border-2 border-white dark:border-[#251920] overflow-hidden shadow-sm bg-[#F3DDE2] flex items-center justify-center text-xs font-semibold text-[#55263D]"
            style={{ zIndex: hovered ? 10 + idx : items.length - idx }}
            title={av.name}
          >
            {av.avatar ? (
              <img src={av.avatar} alt={av.name} className="w-full h-full object-cover" />
            ) : (
              <span>{av.initials || av.name?.[0] || 'W'}</span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

// 6. TOAST STACK
export function ToastStack({ notifications = [], onDismiss }) {
  const [expanded, setExpanded] = useState(false);
  const visible = notifications.slice(0, 4);

  if (visible.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 w-80 sm:w-96"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="relative flex flex-col gap-2">
        <AnimatePresence>
          {visible.map((item, idx) => {
            const isTop = idx === 0;
            const yOffset = expanded ? 0 : idx * -8;
            const scale = expanded ? 1 : 1 - idx * 0.04;
            const opacity = expanded ? 1 : 1 - idx * 0.18;

            if (!expanded && idx > 2) return null;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity, y: yOffset, scale }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                onClick={() => setExpanded(!expanded)}
                className={`p-3.5 rounded-xl border shadow-lg backdrop-blur-md cursor-pointer transition-colors ${
                  isTop
                    ? 'bg-white/95 border-slate-200'
                    : 'bg-slate-50/95 border-slate-200'
                }`}
                style={{
                  position: expanded ? 'relative' : idx === 0 ? 'relative' : 'absolute',
                  bottom: expanded ? 'auto' : 0,
                  left: 0,
                  right: 0,
                  zIndex: visible.length - idx,
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                      {item.type || 'Update'}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {item.title}
                    </p>
                    {expanded && item.message && (
                      <p className="text-xs text-slate-700 mt-1">
                        {item.message}
                      </p>
                    )}
                  </div>
                  {onDismiss && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDismiss(item.id);
                      }}
                      className="text-xs text-slate-500 hover:text-slate-900 px-1.5 py-0.5"
                      aria-label="Dismiss notification"
                    >
                      ×
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

// 7. SWIPE ACTIONS (Mobile-friendly slide to reveal actions)
export function SwipeActionRow({ children, actions = [] }) {
  const [swiped, setSwiped] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-xl">
      <div className="absolute inset-y-0 right-0 flex items-center gap-1.5 px-3 bg-[#F3DDE2] dark:bg-[#33202B]">
        {actions.map((act) => (
          <button
            key={act.label}
            onClick={() => {
              act.onClick();
              setSwiped(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              act.variant === 'primary'
                ? 'bg-[#55263D] text-white'
                : 'bg-white text-[#55263D] border border-[#55263D]/20'
            }`}
          >
            {act.label}
          </button>
        ))}
      </div>
      <motion.div
        drag="x"
        dragConstraints={{ left: -180, right: 0 }}
        dragElastic={0.1}
        animate={{ x: swiped ? -160 : 0 }}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) setSwiped(true);
          else setSwiped(false);
        }}
        className="relative z-10 bg-white"
      >
        {children}
      </motion.div>
    </div>
  );
}

// 8. CHECKMARK DRAW (SVG stroke animation)
export function CheckmarkDraw({ size = 44, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      <motion.circle
        cx="24"
        cy="24"
        r="20"
        stroke="#C69B68"
        strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      />
      <motion.path
        d="M15 24.5L21.5 31L33.5 18"
        stroke="#55263D"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, delay: 0.25, ease: 'easeOut' }}
      />
    </svg>
  );
}

// 9. CAROUSEL DEPTH (Center sharp, sides shrunk & blurred)
export function CarouselDepth({ items = [], renderItem }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  if (!items.length) return null;

  return (
    <div className="relative w-full py-6">
      <div className="flex items-center justify-center gap-4 md:gap-6 overflow-hidden">
        {items.map((item, idx) => {
          const isCenter = idx === activeIndex;
          const isAdjacent =
            idx === (activeIndex - 1 + items.length) % items.length ||
            idx === (activeIndex + 1) % items.length;

          if (!isCenter && !isAdjacent && items.length > 3) return null;

          return (
            <motion.div
              key={item.id || idx}
              animate={{
                scale: isCenter ? 1 : 0.88,
                opacity: isCenter ? 1 : 0.65,
                filter: isCenter ? 'blur(0px)' : 'blur(1.5px)',
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActiveIndex(idx)}
              className={`cursor-pointer transition-all ${
                isCenter ? 'w-full md:w-[54%] z-20' : 'hidden md:block md:w-[28%] z-10'
              }`}
            >
              {renderItem(item, isCenter)}
            </motion.div>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-3 mt-6">
        <button
          onClick={prev}
          className="px-4 py-1.5 rounded-full border border-[#55263D]/25 text-sm font-medium hover:bg-[#55263D] hover:text-white transition-colors"
        >
          Previous
        </button>
        <div className="flex gap-1.5">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? 'w-6 bg-[#55263D]' : 'w-2 bg-[#D9A6B5]'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="px-4 py-1.5 rounded-full border border-[#55263D]/25 text-sm font-medium hover:bg-[#55263D] hover:text-white transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
}

// 10. DELETE COLLAPSE
export function DeleteCollapse({ children, isVisible = true }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0, overflow: 'hidden' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

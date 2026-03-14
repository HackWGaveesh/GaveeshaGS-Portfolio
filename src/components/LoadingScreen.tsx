import { motion, useReducedMotion } from 'framer-motion';

const nameParts = 'Gaveesha G S'.split('');

export default function LoadingScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' } }}
      aria-hidden="true"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-surface/80 px-8 py-10 shadow-glow backdrop-blur-xl sm:px-12">
        <div className="aurora-layer opacity-70" />
        <motion.div
          className="relative flex flex-wrap justify-center gap-x-0.5 text-center text-3xl font-bold tracking-[0.18em] text-foreground sm:text-5xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.045 },
            },
          }}
        >
          {nameParts.map((character, index) => (
            <motion.span
              key={`${character}-${index}`}
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: reduceMotion ? 0 : 0.42, ease: 'easeOut' },
                },
              }}
            >
              {character === ' ' ? '\u00A0' : character}
            </motion.span>
          ))}
        </motion.div>
        <motion.div
          className="relative mt-6 h-px w-full origin-left bg-gradient-to-r from-accent via-accent-soft to-accent-secondary"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            delay: reduceMotion ? 0 : 0.25,
            ease: 'easeOut',
          }}
        />
      </div>
    </motion.div>
  );
}

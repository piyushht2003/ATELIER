import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from './Reveal';

export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}

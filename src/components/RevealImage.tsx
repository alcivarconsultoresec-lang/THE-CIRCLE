import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  parallaxOffset?: number;
  priority?: boolean;
  delay?: number;
}

export function RevealImage({
  src,
  alt,
  className = '',
  parallaxOffset = 28,
  priority = false,
  delay = 0,
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset]);

  return (
    <motion.div
      ref={ref}
      className={`reveal-frame ${className}`}
      initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.7 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{
          y,
          scale: 1.09,
        }}
      />
    </motion.div>
  );
}

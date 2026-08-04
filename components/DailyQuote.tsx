'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { Quote as QuoteType } from '@/hooks/useEngagement';

interface DailyQuoteProps {
  quote: QuoteType;
}

export function DailyQuote({ quote }: DailyQuoteProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 border border-primary/20 relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute -top-10 -right-10 text-primary/5 text-9xl">
        <Quote strokeWidth={0.5} />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative z-10"
      >
        <p className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-relaxed">
          {quote.text}
        </p>
        <p className="text-sm md:text-base text-muted-foreground italic">
          — {quote.author}
        </p>
      </motion.div>

      {/* Daily indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="absolute bottom-4 right-4"
      >
        <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
          Today's Inspiration
        </span>
      </motion.div>
    </motion.div>
  );
}

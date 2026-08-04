'use client';

import { motion } from 'framer-motion';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export const CategoryFilter = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap gap-3"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onSelectCategory(null)}
        className={`px-4 py-2 rounded-full font-semibold transition-all ${
          selectedCategory === null
            ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
            : 'bg-muted text-foreground hover:bg-muted/80'
        }`}
      >
        All
      </motion.button>

      {categories.map(category => (
        <motion.button
          key={category}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectCategory(category)}
          className={`px-4 py-2 rounded-full font-semibold transition-all ${
            selectedCategory === category
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
              : 'bg-muted text-foreground hover:bg-muted/80'
          }`}
        >
          {category}
        </motion.button>
      ))}
    </motion.div>
  );
};

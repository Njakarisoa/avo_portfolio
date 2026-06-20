'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2 } from 'lucide-react';

export const Loader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative flex flex-col items-center gap-4">
            <motion.div
              className="relative w-20 h-20"
              animate={{
                rotate: 360,
              }}
              transition={{
                rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
              }}
            >
              <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
              <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Code2 className="w-8 h-8 text-primary" />
              </div>
            </motion.div>
            
            <motion.div
              className="flex gap-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {['L', 'o', 'a', 'd', 'i', 'n', 'g'].map((letter, index) => (
                <motion.span
                  key={index}
                  className="text-lg font-poppins font-bold text-primary"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    y: {
                      duration: 0.5,
                      repeat: Infinity,
                      delay: index * 0.1,
                    },
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
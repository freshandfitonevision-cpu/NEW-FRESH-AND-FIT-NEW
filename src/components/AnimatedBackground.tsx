/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

export const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
      {/* Floating subtle glowing pink & peach shapes */}
      <motion.div
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-gradient-to-br from-[#FCE7EF] to-[#F4A261] opacity-30 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 50, -40, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/3 -right-20 w-[30rem] h-[30rem] rounded-full bg-gradient-to-tl from-[#E85D75] to-[#FCE7EF] opacity-20 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, 30, -50, 0],
          y: [0, 60, 20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-32 left-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-[#F4A261] to-[#FCE7EF] opacity-25 blur-3xl"
      />
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  // 3D tilt effect handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = ((e.clientY - centerY) / rect.height) * 5;
    const rotateY = -((e.clientX - centerX) / rect.width) * 5;
    target.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section className="relative pt-24 pb-32 overflow-hidden">
      {/* Background Image */}
      <img
        src="https://i.pinimg.com/736x/af/f3/a3/aff3a3cd3f49a9e9d00c120eac10a94d.jpg"
        alt="Wolangalan Apothecary Cover"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-800/70 to-teal-700/70" />

      {/* Background elements */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-300 rounded-full filter blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-300 rounded-full filter blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white drop-shadow-lg">
            <span className="bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
              Wolangalan
            </span>
            <br />
            <span className="text-slate-100">Apothecary</span>
          </h1>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow">
            Pure, sustainably-sourced medicinal herbs for wellness, healing, and natural living.
            Traditional wisdom meets modern wellness.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <button className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold rounded-full shadow-lg hover:shadow-emerald-200 transition-all duration-300">
              Shop Now
            </button>
          </motion.div>
        </motion.div>

        {/* 3D tilting hero image with user's specified photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.5, type: 'spring', stiffness: 120, damping: 15 }}
          className="absolute -bottom-10 right-10 w-80 h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
          style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src="https://i.pinimg.com/1200x/fd/92/79/fd927936f46941b51795b0362b8ead23.jpg"
            alt="Wolangalan Herbal Collection"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Decorative rotating circle with image */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center shadow-lg border-4 border-emerald-200 overflow-hidden"
        >
          <motion.img
            src="https://i.pinimg.com/1200x/6f/b4/35/6fb4354676ab0f0b355e1453dc4e6b22.jpg"
            alt="Wolangalan decorative"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const fallback = target.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'block';
            }}
          />
          {/* Fallback spinning ring if image fails to load */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="hidden w-20 h-20 border-4 border-emerald-200 border-t-emerald-500 rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
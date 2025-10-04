import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Palette } from 'lucide-react';
import { getThemeOptions } from '../data/themes.js';

const ThemeSelector = ({ selectedTheme, onThemeSelect, className = '' }) => {
  const [hoveredTheme, setHoveredTheme] = useState(null);
  const themes = getThemeOptions();

  const handleThemeSelect = (theme) => {
    onThemeSelect(theme);
    // Add a small celebration effect
    const confetti = document.createElement('div');
    confetti.className = 'fixed inset-0 pointer-events-none z-50';
    confetti.innerHTML = '✨';
    document.body.appendChild(confetti);
    setTimeout(() => document.body.removeChild(confetti), 1000);
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Palette className="w-6 h-6 text-purple-600" />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Pick Your Perfect Theme
          </h2>
        </div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Choose from our collection of beautiful, emotion-driven templates. Whether it's romantic, playful, or elegantly minimal, we have the perfect style for your special someone.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {themes.map((theme) => (
          <motion.div
            key={theme.id}
            className="relative cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onHoverStart={() => setHoveredTheme(theme.id)}
            onHoverEnd={() => setHoveredTheme(null)}
            onClick={() => handleThemeSelect(theme)}
          >
            <div className={`
              relative p-6 rounded-2xl border-2 transition-all duration-300
              ${selectedTheme?.id === theme.id 
                ? 'border-purple-500 shadow-lg shadow-purple-200' 
                : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
              }
              bg-gradient-to-br ${theme.colors.background}
            `}>
              {/* Selection indicator */}
              {selectedTheme?.id === theme.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center"
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              )}

              {/* Theme preview */}
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{theme.preview}</div>
                <div className={`w-full h-20 rounded-lg ${theme.colors.cardBg} backdrop-blur-sm border border-white/20 flex items-center justify-center`}>
                  <div className={`text-2xl ${theme.fonts.heading}`} style={{ color: theme.colors.text }}>
                    {theme.name}
                  </div>
                </div>
              </div>

              {/* Theme info */}
              <div className="space-y-2">
                <h3 className={`text-xl font-semibold ${theme.fonts.heading}`} style={{ color: theme.colors.text }}>
                  {theme.name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {theme.description}
                </p>
              </div>

              {/* Color palette preview */}
              <div className="flex gap-2 mt-4">
                <div 
                  className="w-4 h-4 rounded-full border border-white/30"
                  style={{ backgroundColor: theme.colors.primary }}
                />
                <div 
                  className="w-4 h-4 rounded-full border border-white/30"
                  style={{ backgroundColor: theme.colors.secondary }}
                />
                <div 
                  className="w-4 h-4 rounded-full border border-white/30"
                  style={{ backgroundColor: theme.colors.accent }}
                />
              </div>

              {/* Hover effect overlay */}
              {hoveredTheme === theme.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center"
                >
                  <div className="text-white font-semibold bg-black/20 px-4 py-2 rounded-lg">
                    Select This Theme
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {selectedTheme && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center"
        >
          <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${selectedTheme.colors.cardBg} backdrop-blur-sm border border-white/20`}>
            <Check className="w-5 h-5 text-green-600" />
            <span className="font-medium" style={{ color: selectedTheme.colors.text }}>
              {selectedTheme.name} theme selected
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ThemeSelector;


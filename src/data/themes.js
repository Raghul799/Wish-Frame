// Theme data structure for WishFrame templates
export const themes = {
  romantic: {
    id: 'romantic',
    name: 'Romantic',
    description: 'Perfect for anniversaries, proposals, and intimate celebrations',
    colors: {
      primary: '#FFB6C1',
      secondary: '#FFC0CB',
      accent: '#FF69B4',
      background: 'from-pink-100 via-rose-50 to-red-50',
      text: '#8B5A5A',
      cardBg: 'bg-white/70'
    },
    fonts: {
      heading: 'font-serif',
      body: 'font-sans'
    },
    animations: {
      entrance: 'fadeInUp',
      hover: 'gentle-float',
      transition: 'smooth'
    },
    elements: {
      hearts: true,
      flowers: true,
      sparkles: true,
      candleLight: true
    },
    preview: '💕'
  },
  playful: {
    id: 'playful',
    name: 'Playful',
    description: 'Fun and energetic for birthdays and casual celebrations',
    colors: {
      primary: '#FFD700',
      secondary: '#FF6347',
      accent: '#32CD32',
      background: 'from-yellow-100 via-orange-50 to-green-50',
      text: '#FF4500',
      cardBg: 'bg-white/80'
    },
    fonts: {
      heading: 'font-bold',
      body: 'font-medium'
    },
    animations: {
      entrance: 'bounceIn',
      hover: 'bounce',
      transition: 'energetic'
    },
    elements: {
      confetti: true,
      balloons: true,
      stars: true,
      rainbows: true
    },
    preview: '🎉'
  },
  minimal: {
    id: 'minimal',
    name: 'Elegantly Minimal',
    description: 'Clean and sophisticated for professional celebrations',
    colors: {
      primary: '#2C3E50',
      secondary: '#34495E',
      accent: '#3498DB',
      background: 'from-gray-50 via-blue-50 to-slate-50',
      text: '#2C3E50',
      cardBg: 'bg-white/90'
    },
    fonts: {
      heading: 'font-light',
      body: 'font-normal'
    },
    animations: {
      entrance: 'fadeIn',
      hover: 'subtle-lift',
      transition: 'elegant'
    },
    elements: {
      lines: true,
      geometry: true,
      shadows: true,
      space: true
    },
    preview: '✨'
  },
  vintage: {
    id: 'vintage',
    name: 'Vintage Classic',
    description: 'Nostalgic charm for milestone birthdays and memories',
    colors: {
      primary: '#D2691E',
      secondary: '#CD853F',
      accent: '#B8860B',
      background: 'from-amber-100 via-yellow-50 to-orange-50',
      text: '#8B4513',
      cardBg: 'bg-amber-50/80'
    },
    fonts: {
      heading: 'font-serif',
      body: 'font-serif'
    },
    animations: {
      entrance: 'slideInLeft',
      hover: 'vintage-sway',
      transition: 'classic'
    },
    elements: {
      frames: true,
      ribbons: true,
      ornaments: true,
      sepia: true
    },
    preview: '📜'
  },
  kids: {
    id: 'kids',
    name: 'For Kids',
    description: 'Bright and magical for children\'s special moments',
    colors: {
      primary: '#FF1493',
      secondary: '#00CED1',
      accent: '#FFD700',
      background: 'from-pink-100 via-cyan-50 to-yellow-50',
      text: '#FF69B4',
      cardBg: 'bg-white/85'
    },
    fonts: {
      heading: 'font-bold',
      body: 'font-medium'
    },
    animations: {
      entrance: 'zoomIn',
      hover: 'wiggle',
      transition: 'magical'
    },
    elements: {
      animals: true,
      toys: true,
      bubbles: true,
      magic: true
    },
    preview: '🎈'
  },
  friendship: {
    id: 'friendship',
    name: 'Best Friends',
    description: 'Warm and cheerful for celebrating friendships',
    colors: {
      primary: '#9370DB',
      secondary: '#20B2AA',
      accent: '#FFB347',
      background: 'from-purple-100 via-teal-50 to-orange-50',
      text: '#663399',
      cardBg: 'bg-white/75'
    },
    fonts: {
      heading: 'font-semibold',
      body: 'font-normal'
    },
    animations: {
      entrance: 'slideInRight',
      hover: 'friendly-bounce',
      transition: 'warm'
    },
    elements: {
      hugs: true,
      memories: true,
      laughter: true,
      adventures: true
    },
    preview: '🤗'
  }
};

// Helper function to get theme by ID
export const getTheme = (themeId) => {
  return themes[themeId] || themes.romantic;
};

// Helper function to get all theme options for selection
export const getThemeOptions = () => {
  return Object.values(themes);
};


import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Sparkles, ArrowRight, Play, Pause, 
  Volume2, VolumeX, RotateCcw, Share2, Download,
  ChevronLeft, ChevronRight, X, Maximize
} from 'lucide-react';

const CelebrationExperience = ({ experienceData, onClose }) => {
  const [currentSection, setCurrentSection] = useState('welcome');
  const [currentMemoryIndex, setCurrentMemoryIndex] = useState(0);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showFullscreen, setShowFullscreen] = useState(false);
  const [revealedMessages, setRevealedMessages] = useState(new Set());
  const [confettiActive, setConfettiActive] = useState(false);

  const { theme, memories = [], messages = [], recipientName, personalMessage } = experienceData;

  const sections = ['welcome', 'memories', 'messages', 'celebration'];

  useEffect(() => {
    // Trigger confetti on load
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 3000);
  }, []);

  const nextSection = () => {
    const currentIndex = sections.indexOf(currentSection);
    if (currentIndex < sections.length - 1) {
      setCurrentSection(sections[currentIndex + 1]);
    }
  };

  const prevSection = () => {
    const currentIndex = sections.indexOf(currentSection);
    if (currentIndex > 0) {
      setCurrentSection(sections[currentIndex - 1]);
    }
  };

  const nextMemory = () => {
    if (currentMemoryIndex < memories.length - 1) {
      setCurrentMemoryIndex(currentMemoryIndex + 1);
    }
  };

  const prevMemory = () => {
    if (currentMemoryIndex > 0) {
      setCurrentMemoryIndex(currentMemoryIndex - 1);
    }
  };

  const revealMessage = (index) => {
    setRevealedMessages(prev => new Set([...prev, index]));
    setCurrentMessageIndex(index);
  };

  const triggerCelebration = () => {
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 3000);
  };

  const themeColors = theme?.colors || {
    primary: '#9333EA',
    secondary: '#A855F7',
    accent: '#C084FC',
    background: 'from-purple-100 via-pink-50 to-blue-50',
    cardBg: 'bg-white/70'
  };

  const backgroundClass = `bg-gradient-to-br ${themeColors.background}`;

  return (
    <div className={`min-h-screen ${backgroundClass} relative overflow-hidden`}>
      {/* Confetti Animation */}
      {confettiActive && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: i % 3 === 0 ? themeColors.primary : i % 3 === 1 ? themeColors.secondary : themeColors.accent
              }}
              initial={{
                x: Math.random() * window.innerWidth,
                y: -10,
                rotate: 0,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                y: window.innerHeight + 10,
                rotate: 360,
                x: Math.random() * window.innerWidth
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      )}

      {/* Close Button */}
      {onClose && (
        <button
          onClick={onClose}
          className="fixed top-4 right-4 z-40 p-2 bg-black/20 backdrop-blur-sm rounded-full text-white hover:bg-black/30 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Welcome Section */}
      <AnimatePresence mode="wait">
        {currentSection === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen flex items-center justify-center p-4"
          >
            <div className="text-center max-w-2xl">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="mb-8"
              >
                <div className="text-8xl mb-6">{theme?.preview || '✨'}</div>
                <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${theme?.fonts?.heading || 'font-serif'}`} 
                    style={{ color: themeColors.primary }}>
                  {recipientName ? `Happy Birthday, ${recipientName}!` : 'A Special Surprise!'}
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 mb-8">
                  Someone special has created a magical experience just for you
                </p>
              </motion.div>

              {personalMessage && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className={`${themeColors.cardBg} backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20`}
                >
                  <p className="text-lg text-gray-700 italic">"{personalMessage}"</p>
                </motion.div>
              )}

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                onClick={nextSection}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span>Begin the Journey</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Memories Section */}
        {currentSection === 'memories' && memories.length > 0 && (
          <motion.div
            key="memories"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen flex items-center justify-center p-4"
          >
            <div className="max-w-4xl w-full">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold mb-4" style={{ color: themeColors.primary }}>
                  Precious Memories
                </h2>
                <p className="text-xl text-gray-600">
                  {memories.length} special moment{memories.length !== 1 ? 's' : ''} to cherish
                </p>
              </div>

              <div className="relative">
                <div className={`${themeColors.cardBg} backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 shadow-xl`}>
                  {memories[currentMemoryIndex] && (
                    <div className="aspect-video bg-gray-100 relative">
                      {memories[currentMemoryIndex].type === 'image' ? (
                        <img
                          src={memories[currentMemoryIndex].url}
                          alt={memories[currentMemoryIndex].name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <video
                          src={memories[currentMemoryIndex].url}
                          controls
                          className="w-full h-full object-cover"
                        />
                      )}
                      
                      {/* Navigation Arrows */}
                      {memories.length > 1 && (
                        <>
                          <button
                            onClick={prevMemory}
                            disabled={currentMemoryIndex === 0}
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                          >
                            <ChevronLeft className="w-6 h-6" />
                          </button>
                          <button
                            onClick={nextMemory}
                            disabled={currentMemoryIndex === memories.length - 1}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                          >
                            <ChevronRight className="w-6 h-6" />
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  <div className="p-6">
                    {memories[currentMemoryIndex]?.caption && (
                      <p className="text-lg text-gray-700 text-center mb-4">
                        {memories[currentMemoryIndex].caption}
                      </p>
                    )}
                    
                    {memories.length > 1 && (
                      <div className="flex justify-center gap-2 mb-4">
                        {memories.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentMemoryIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all ${
                              index === currentMemoryIndex 
                                ? 'bg-purple-600 scale-125' 
                                : 'bg-gray-300 hover:bg-gray-400'
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    <div className="text-center">
                      <span className="text-sm text-gray-500">
                        {currentMemoryIndex + 1} of {memories.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-8">
                <button
                  onClick={nextSection}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors"
                >
                  <span>Continue to Messages</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Messages Section */}
        {currentSection === 'messages' && messages.length > 0 && (
          <motion.div
            key="messages"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen flex items-center justify-center p-4"
          >
            <div className="max-w-3xl w-full">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold mb-4" style={{ color: themeColors.primary }}>
                  Heartfelt Messages
                </h2>
                <p className="text-xl text-gray-600">
                  Words from the heart, just for you
                </p>
              </div>

              <div className="space-y-6">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: revealedMessages.has(index) ? 1 : 0.3,
                      scale: revealedMessages.has(index) ? 1 : 0.9
                    }}
                    transition={{ duration: 0.5 }}
                    className={`${themeColors.cardBg} backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg cursor-pointer`}
                    onClick={() => revealMessage(index)}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Heart className="w-5 h-5 text-purple-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {message.title}
                      </h3>
                    </div>
                    
                    <AnimatePresence>
                      {revealedMessages.has(index) ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {message.content}
                          </p>
                          {message.audio && (
                            <div className="mt-4">
                              <audio controls src={message.audio} className="w-full" />
                            </div>
                          )}
                        </motion.div>
                      ) : (
                        <div className="text-center py-4">
                          <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                          <p className="text-gray-500">Click to reveal this message</p>
                        </div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-center mt-8">
                <button
                  onClick={nextSection}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors"
                >
                  <span>Final Celebration</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Final Celebration Section */}
        {currentSection === 'celebration' && (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen flex items-center justify-center p-4"
          >
            <div className="text-center max-w-2xl">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="mb-8"
              >
                <div className="text-8xl mb-6">🎉</div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: themeColors.primary }}>
                  You Are Loved!
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 mb-8">
                  This special WishFrame was created with love, just for you. 
                  Every memory, every message, every moment was chosen to celebrate you.
                </p>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button
                  onClick={triggerCelebration}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Celebrate Again!</span>
                </button>
                
                <button
                  onClick={() => setCurrentSection('welcome')}
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-full hover:bg-purple-50 transition-colors"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Experience Again</span>
                </button>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="mt-8 text-gray-500"
              >
                <p>Made with ❤️ using WishFrame</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex gap-2">
          {sections.map((section, index) => (
            <button
              key={section}
              onClick={() => setCurrentSection(section)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSection === section 
                  ? 'bg-white scale-125 shadow-lg' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Section Navigation */}
      <div className="fixed bottom-8 right-8 z-30 flex gap-2">
        <button
          onClick={prevSection}
          disabled={sections.indexOf(currentSection) === 0}
          className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSection}
          disabled={sections.indexOf(currentSection) === sections.length - 1}
          className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CelebrationExperience;


import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import ThemeSelector from './ThemeSelector.jsx';
import MemoryUpload from './MemoryUpload.jsx';
import MessageEditor from './MessageEditor.jsx';
import ShareExperience from './ShareExperience.jsx';
import { getTheme } from '../data/themes.js';

const CreateExperience = ({ onClose, initialThemeId = null }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [experienceData, setExperienceData] = useState({
    theme: null,
    memories: [],
    messages: [],
    title: '',
    recipientName: '',
    scheduledDate: null
  });

  const steps = [
    { id: 1, title: 'Choose Theme', description: 'Pick your perfect style' },
    { id: 2, title: 'Add Memories', description: 'Upload photos & videos' },
    { id: 3, title: 'Write Messages', description: 'Add heartfelt words' },
    { id: 4, title: 'Share & Celebrate', description: 'Generate your magic link' }
  ];

  const handleThemeSelect = (theme) => {
    setSelectedTheme(theme);
    setExperienceData(prev => ({ ...prev, theme }));
  };

  const handleMemoriesChange = (memories) => {
    setExperienceData(prev => ({ ...prev, memories }));
  };

  const handleMessagesChange = (messages) => {
    setExperienceData(prev => ({ ...prev, messages }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedTheme !== null;
      case 2:
        return experienceData.memories.length > 0 || true; // Allow proceeding for demo
      case 3:
        return experienceData.messages.length > 0 || true; // Allow proceeding for demo
      case 4:
        return true;
      default:
        return false;
    }
  };

  // Apply theme to background when selected
  const backgroundClass = selectedTheme 
    ? `bg-gradient-to-br ${selectedTheme.colors.background}`
    : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50';

  // If an initial theme ID is provided, preselect it
  useEffect(() => {
    if (initialThemeId) {
      const theme = getTheme(initialThemeId);
      setSelectedTheme(theme);
      setExperienceData(prev => ({ ...prev, theme }));
    }
  }, [initialThemeId]);

  return (
    <div className={`min-h-screen ${backgroundClass} transition-all duration-1000`}>
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Create Your WishFrame
              </h1>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-12">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-300
                  ${currentStep >= step.id 
                    ? 'bg-purple-600 text-white shadow-lg' 
                    : 'bg-white text-gray-400 border-2 border-gray-200'
                  }
                `}>
                  {step.id}
                </div>
                <div className="mt-2 text-center">
                  <div className={`font-medium ${currentStep >= step.id ? 'text-purple-600' : 'text-gray-400'}`}>
                    {step.title}
                  </div>
                  <div className="text-sm text-gray-500">
                    {step.description}
                  </div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`
                  flex-1 h-0.5 mx-4 transition-all duration-300
                  ${currentStep > step.id ? 'bg-purple-600' : 'bg-gray-200'}
                `} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[500px]"
          >
            {currentStep === 1 && (
              <ThemeSelector
                selectedTheme={selectedTheme}
                onThemeSelect={handleThemeSelect}
              />
            )}
            
            {currentStep === 2 && (
              <MemoryUpload
                selectedTheme={selectedTheme}
                onMemoriesChange={handleMemoriesChange}
              />
            )}
            
            {currentStep === 3 && (
              <MessageEditor
                selectedTheme={selectedTheme}
                onMessagesChange={handleMessagesChange}
              />
            )}
            
            {currentStep === 4 && (
              <ShareExperience
                experienceData={experienceData}
                selectedTheme={selectedTheme}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200
              ${currentStep === 1 
                ? 'text-gray-400 cursor-not-allowed' 
                : 'text-gray-700 hover:text-purple-600 hover:bg-white/50'
              }
            `}
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="text-sm text-gray-500">
            Step {currentStep} of {steps.length}
          </div>

          <button
            onClick={nextStep}
            disabled={currentStep === steps.length || !canProceed()}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200
              ${currentStep === steps.length || !canProceed()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl'
              }
            `}
          >
            {currentStep === steps.length ? 'Complete' : 'Next'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateExperience;


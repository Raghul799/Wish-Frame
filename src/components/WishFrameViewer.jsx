import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Home, Sparkles } from 'lucide-react';
import CelebrationExperience from './CelebrationExperience.jsx';

const WishFrameViewer = ({ linkId }) => {
  const [experienceData, setExperienceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadExperience = () => {
      try {
        // In a real app, this would fetch from a backend API
        const storedData = localStorage.getItem(`wishframe_${linkId}`);
        
        if (storedData) {
          const data = JSON.parse(storedData);
          
          // Check if the experience is scheduled and not yet active
          if (data.shareMethod === 'scheduled' && data.scheduledDate) {
            const scheduledTime = new Date(data.scheduledDate);
            const now = new Date();
            
            if (now < scheduledTime) {
              setError({
                type: 'scheduled',
                scheduledDate: scheduledTime,
                message: 'This WishFrame is scheduled for a future date.'
              });
              setLoading(false);
              return;
            }
          }
          
          setExperienceData(data);
        } else {
          setError({
            type: 'not_found',
            message: 'This WishFrame could not be found or may have expired.'
          });
        }
      } catch (err) {
        setError({
          type: 'error',
          message: 'An error occurred while loading this WishFrame.'
        });
      } finally {
        setLoading(false);
      }
    };

    if (linkId) {
      loadExperience();
    } else {
      setError({
        type: 'invalid',
        message: 'Invalid WishFrame link.'
      });
      setLoading(false);
    }
  }, [linkId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="relative mb-8">
            <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto"></div>
            <Sparkles className="w-8 h-8 text-purple-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Your WishFrame</h2>
          <p className="text-gray-600">Preparing something magical...</p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg max-w-md w-full text-center"
        >
          <div className="mb-6">
            {error.type === 'scheduled' ? (
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-blue-600" />
              </div>
            ) : (
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
            )}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {error.type === 'scheduled' ? 'Coming Soon!' : 'Oops!'}
          </h2>
          
          <p className="text-gray-600 mb-6">
            {error.message}
          </p>

          {error.type === 'scheduled' && error.scheduledDate && (
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <p className="text-blue-800 font-medium">
                This WishFrame will be available on:
              </p>
              <p className="text-blue-900 text-lg font-bold">
                {error.scheduledDate.toLocaleDateString()} at {error.scheduledDate.toLocaleTimeString()}
              </p>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => window.location.href = '/'}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Go to WishFrame Home</span>
            </button>
            
            {error.type === 'not_found' && (
              <button
                onClick={() => window.location.reload()}
                className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Try Again
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  if (experienceData) {
    return <CelebrationExperience experienceData={experienceData} />;
  }

  return null;
};

export default WishFrameViewer;


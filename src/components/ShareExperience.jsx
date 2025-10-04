import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Link, Copy, Share2, Calendar, Clock, Send, 
  Facebook, Twitter, MessageCircle, Mail, 
  Check, ExternalLink, Sparkles, Heart
} from 'lucide-react';

const ShareExperience = ({ experienceData, selectedTheme, className = '' }) => {
  const [magicLink, setMagicLink] = useState('');
  const [isLinkGenerated, setIsLinkGenerated] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [shareMethod, setShareMethod] = useState('immediate'); // immediate, scheduled
  const [scheduledDate, setScheduledDate] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [personalMessage, setPersonalMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateMagicLink = () => {
    setIsGenerating(true);
    
    // Simulate link generation process
    setTimeout(() => {
      const linkId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      const baseUrl = window.location.origin;
      const generatedLink = `${baseUrl}/wish/${linkId}`;
      
      setMagicLink(generatedLink);
      setIsLinkGenerated(true);
      setIsGenerating(false);
      
      // Store experience data in localStorage (in real app, this would be sent to backend)
      const experienceWithLink = {
        ...experienceData,
        linkId,
        recipientName,
        personalMessage,
        shareMethod,
        scheduledDate,
        createdAt: new Date().toISOString(),
        isActive: shareMethod === 'immediate'
      };
      
      localStorage.setItem(`wishframe_${linkId}`, JSON.stringify(experienceWithLink));
    }, 2000);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(magicLink);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const shareViaMethod = (method) => {
    const shareText = personalMessage || `Check out this special WishFrame I created for you! 🎉`;
    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(magicLink);
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
      email: `mailto:?subject=A Special WishFrame for You&body=${shareText}%0A%0A${magicLink}`
    };
    
    if (shareUrls[method]) {
      window.open(shareUrls[method], '_blank');
    }
  };

  const themeColors = selectedTheme?.colors || {
    primary: '#9333EA',
    secondary: '#A855F7',
    accent: '#C084FC',
    background: 'from-purple-100 via-pink-50 to-blue-50',
    cardBg: 'bg-white/70'
  };

  const shareOptions = [
    { id: 'facebook', name: 'Facebook', icon: Facebook, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'text-sky-500', bgColor: 'bg-sky-50' },
    { id: 'whatsapp', name: 'WhatsApp', icon: MessageCircle, color: 'text-green-600', bgColor: 'bg-green-50' },
    { id: 'email', name: 'Email', icon: Mail, color: 'text-gray-600', bgColor: 'bg-gray-50' }
  ];

  return (
    <div className={`w-full ${className}`}>
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Share2 className="w-6 h-6" style={{ color: themeColors.primary }} />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Share with a Magic Link
          </h2>
        </div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Generate a unique, shareable link that works on any device. Schedule it to go live at the perfect moment, or send it right away.
        </p>
      </div>

      {!isLinkGenerated ? (
        <div className={`${themeColors.cardBg} backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg max-w-2xl mx-auto`}>
          <div className="space-y-6">
            {/* Recipient Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient's Name (Optional)
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g., Sarah, Mom, Best Friend"
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Personal Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Personal Message for Sharing
              </label>
              <textarea
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                placeholder="Add a personal note that will accompany the link when you share it..."
                rows={3}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Share Method */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                When to Share
              </label>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="shareMethod"
                    value="immediate"
                    checked={shareMethod === 'immediate'}
                    onChange={(e) => setShareMethod(e.target.value)}
                    className="mr-3 text-purple-600 focus:ring-purple-500"
                  />
                  <div className="flex items-center gap-2">
                    <Send className="w-4 h-4 text-green-600" />
                    <div>
                      <div className="font-medium text-gray-900">Share Immediately</div>
                      <div className="text-sm text-gray-500">Generate link and share right away</div>
                    </div>
                  </div>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="shareMethod"
                    value="scheduled"
                    checked={shareMethod === 'scheduled'}
                    onChange={(e) => setShareMethod(e.target.value)}
                    className="mr-3 text-purple-600 focus:ring-purple-500"
                  />
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="font-medium text-gray-900">Schedule for Later</div>
                      <div className="text-sm text-gray-500">Set a specific date and time</div>
                    </div>
                  </div>
                </label>
              </div>

              {shareMethod === 'scheduled' && (
                <div className="mt-3">
                  <input
                    type="datetime-local"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    min={new Date().toISOString().slice(0, 16)}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              )}
            </div>

            {/* Generate Button */}
            <button
              onClick={generateMagicLink}
              disabled={isGenerating || (shareMethod === 'scheduled' && !scheduledDate)}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              {isGenerating ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating Magic Link...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Magic Link</span>
                </div>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${themeColors.cardBg} backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg text-center`}
          >
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-green-100 rounded-full">
                <Check className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Your Magic Link is Ready! ✨
            </h3>
            <p className="text-gray-600 mb-6">
              {shareMethod === 'scheduled' 
                ? `Your WishFrame will go live on ${new Date(scheduledDate).toLocaleString()}`
                : 'Your WishFrame is now live and ready to share!'
              }
            </p>

            {/* Magic Link Display */}
            <div className="bg-white/80 rounded-lg p-4 border border-gray-200 mb-6">
              <div className="flex items-center gap-3">
                <Link className="w-5 h-5 text-purple-600 flex-shrink-0" />
                <input
                  type="text"
                  value={magicLink}
                  readOnly
                  className="flex-1 bg-transparent border-none outline-none text-gray-700 font-mono text-sm"
                />
                <button
                  onClick={copyToClipboard}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200
                    ${copySuccess 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                    }
                  `}
                >
                  {copySuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span className="text-sm font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span className="text-sm font-medium">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Preview Link */}
            <button
              onClick={() => window.open(magicLink, '_blank')}
              className="inline-flex items-center gap-2 px-4 py-2 text-purple-600 hover:text-purple-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Preview Your WishFrame</span>
            </button>
          </motion.div>

          {/* Share Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`${themeColors.cardBg} backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg`}
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              Share Your Magic Link
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {shareOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.id}
                    onClick={() => shareViaMethod(option.id)}
                    className={`
                      p-4 rounded-xl border-2 border-gray-200 hover:border-purple-300 
                      transition-all duration-200 text-center group hover:scale-105
                      ${option.bgColor}
                    `}
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${option.color}`} />
                    <div className="text-sm font-medium text-gray-900">{option.name}</div>
                  </button>
                );
              })}
            </div>

            {personalMessage && (
              <div className="bg-white/60 rounded-lg p-4 border border-gray-200">
                <h4 className="font-medium text-gray-900 mb-2">Your sharing message:</h4>
                <p className="text-gray-700 italic">"{personalMessage}"</p>
              </div>
            )}
          </motion.div>

          {/* Experience Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`${themeColors.cardBg} backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg`}
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              Your WishFrame Summary
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl mb-2">{selectedTheme?.preview || '✨'}</div>
                <div className="font-medium text-gray-900">{selectedTheme?.name || 'Theme'}</div>
                <div className="text-sm text-gray-500">Selected theme</div>
              </div>
              
              <div>
                <div className="text-3xl mb-2">📸</div>
                <div className="font-medium text-gray-900">{experienceData.memories?.length || 0}</div>
                <div className="text-sm text-gray-500">Memories uploaded</div>
              </div>
              
              <div>
                <div className="text-3xl mb-2">💌</div>
                <div className="font-medium text-gray-900">{experienceData.messages?.length || 0}</div>
                <div className="text-sm text-gray-500">Messages added</div>
              </div>
            </div>

            {recipientName && (
              <div className="mt-6 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 rounded-full">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="text-gray-700">Created for {recipientName}</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ShareExperience;


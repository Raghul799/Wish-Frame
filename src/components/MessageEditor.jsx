import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Plus, X, Heart, Sparkles, Calendar, Clock } from 'lucide-react';

const MessageEditor = ({ selectedTheme, onMessagesChange, className = '' }) => {
  const [messages, setMessages] = useState([]);
  const [showAddMessage, setShowAddMessage] = useState(false);
    const [newMessage, setNewMessage] = useState({
      title: '',
      content: '',
      type: 'heartfelt', // heartfelt, funny, memory, wish
      revealTiming: 'immediate', // immediate, delayed, scheduled
      scheduledTime: '',
      animation: 'fadeIn',
      audio: ''
    });

  const messageTypes = [
    {
      id: 'heartfelt',
      name: 'Heartfelt',
      icon: Heart,
      description: 'Express your deepest feelings',
      color: 'text-red-500',
      bgColor: 'bg-red-50'
    },
    {
      id: 'funny',
      name: 'Funny',
      icon: Sparkles,
      description: 'Share a laugh and bring joy',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 'memory',
      name: 'Memory',
      icon: Calendar,
      description: 'Recall a special moment',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'wish',
      name: 'Wish',
      icon: Sparkles,
      description: 'Share your hopes and dreams',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50'
    }
  ];

  const revealTimings = [
    { id: 'immediate', name: 'Show Immediately', description: 'Visible right away' },
    { id: 'delayed', name: 'Reveal Gradually', description: 'Appears after other content' },
    { id: 'scheduled', name: 'Schedule for Later', description: 'Set a specific time' }
  ];

  const animations = [
    { id: 'fadeIn', name: 'Fade In', description: 'Gentle appearance' },
    { id: 'slideUp', name: 'Slide Up', description: 'Rises from bottom' },
    { id: 'typewriter', name: 'Typewriter', description: 'Types out letter by letter' },
    { id: 'sparkle', name: 'Sparkle', description: 'Magical entrance' }
  ];

  const handleAddMessage = () => {
    if (newMessage.title.trim() && newMessage.content.trim()) {
      const message = {
        id: Date.now() + Math.random(),
        ...newMessage,
        createdAt: new Date().toISOString(),
        order: messages.length
      };
      
      const updatedMessages = [...messages, message];
      setMessages(updatedMessages);
      onMessagesChange(updatedMessages);
      
      // Reset form (keep audio field present)
      setNewMessage({
        title: '',
        content: '',
        type: 'heartfelt',
        revealTiming: 'immediate',
        scheduledTime: '',
        animation: 'fadeIn',
        audio: ''
      });
      setShowAddMessage(false);
    }
  };

  const removeMessage = (id) => {
    const updatedMessages = messages.filter(message => message.id !== id);
    setMessages(updatedMessages);
    onMessagesChange(updatedMessages);
  };

  const updateMessage = (id, updates) => {
    const updatedMessages = messages.map(message =>
      message.id === id ? { ...message, ...updates } : message
    );
    setMessages(updatedMessages);
    onMessagesChange(updatedMessages);
  };

  const getMessageTypeInfo = (typeId) => {
    return messageTypes.find(type => type.id === typeId) || messageTypes[0];
  };

  const themeColors = selectedTheme?.colors || {
    primary: '#9333EA',
    secondary: '#A855F7',
    accent: '#C084FC',
    background: 'from-purple-100 via-pink-50 to-blue-50',
    cardBg: 'bg-white/70'
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <MessageCircle className="w-6 h-6" style={{ color: themeColors.primary }} />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Write Your Messages
          </h2>
        </div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Add heartfelt words that will touch their heart. Create multiple messages that reveal at different moments for maximum impact.
        </p>
      </div>

      {/* Add Message Button */}
      {!showAddMessage && (
        <div className="text-center mb-8">
          <button
            onClick={() => setShowAddMessage(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            Add Your First Message
          </button>
        </div>
      )}

      {/* Add Message Form */}
      <AnimatePresence>
        {showAddMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`${themeColors.cardBg} backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg mb-8`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Create New Message</h3>
              <button
                onClick={() => setShowAddMessage(false)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Voice Recording Feature */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Attach Voice Message</label>
                <VoiceRecorder onSave={(audioUrl) => setNewMessage({ ...newMessage, audio: audioUrl })} />
                {newMessage.audio && (
                  <audio controls src={newMessage.audio} className="mt-2 w-full" />
                )}
              </div>


// Move VoiceRecorder outside MessageEditor
              {/* Message Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message Title
                </label>
                <input
                  type="text"
                  value={newMessage.title}
                  onChange={(e) => setNewMessage({ ...newMessage, title: e.target.value })}
                  placeholder="e.g., Happy Birthday, My Love!"
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Message Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  value={newMessage.content}
                  onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
                  placeholder="Write your heartfelt message here..."
                  rows={4}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Message Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Message Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {messageTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setNewMessage({ ...newMessage, type: type.id })}
                        className={`
                          p-3 rounded-lg border-2 transition-all duration-200 text-center
                          ${newMessage.type === type.id
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                          }
                        `}
                      >
                        <Icon className={`w-5 h-5 mx-auto mb-1 ${type.color}`} />
                        <div className="text-sm font-medium text-gray-900">{type.name}</div>
                        <div className="text-xs text-gray-500">{type.description}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reveal Timing */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  When to Reveal
                </label>
                <div className="space-y-2">
                  {revealTimings.map((timing) => (
                    <label key={timing.id} className="flex items-center">
                      <input
                        type="radio"
                        name="revealTiming"
                        value={timing.id}
                        checked={newMessage.revealTiming === timing.id}
                        onChange={(e) => setNewMessage({ ...newMessage, revealTiming: e.target.value })}
                        className="mr-3 text-purple-600 focus:ring-purple-500"
                      />
                      <div>
                        <div className="font-medium text-gray-900">{timing.name}</div>
                        <div className="text-sm text-gray-500">{timing.description}</div>
                      </div>
                    </label>
                  ))}
                </div>

                {newMessage.revealTiming === 'scheduled' && (
                  <div className="mt-3">
                    <input
                      type="datetime-local"
                      value={newMessage.scheduledTime}
                      onChange={(e) => setNewMessage({ ...newMessage, scheduledTime: e.target.value })}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>

              {/* Animation Style */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Animation Style
                </label>
                <select
                  value={newMessage.animation}
                  onChange={(e) => setNewMessage({ ...newMessage, animation: e.target.value })}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {animations.map((animation) => (
                    <option key={animation.id} value={animation.id}>
                      {animation.name} - {animation.description}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleAddMessage}
                  disabled={!newMessage.title.trim() || !newMessage.content.trim()}
                  className="flex-1 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Add Message
                </button>
                <button
                  onClick={() => setShowAddMessage(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages List */}
      {messages.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold text-gray-900">
              Your Messages ({messages.length})
            </h3>
            {!showAddMessage && (
              <button
                onClick={() => setShowAddMessage(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Another
              </button>
            )}
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              {messages.map((message, index) => {
                const typeInfo = getMessageTypeInfo(message.type);
                const Icon = typeInfo.icon;
                
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`${themeColors.cardBg} backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${typeInfo.bgColor}`}>
                          <Icon className={`w-5 h-5 ${typeInfo.color}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{message.title}</h4>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span>{typeInfo.name}</span>
                            <span>•</span>
                            <span>{revealTimings.find(t => t.id === message.revealTiming)?.name}</span>
                            {message.revealTiming === 'scheduled' && message.scheduledTime && (
                              <>
                                <span>•</span>
                                <Clock className="w-3 h-3" />
                                <span>{new Date(message.scheduledTime).toLocaleString()}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => removeMessage(message.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="bg-white/50 rounded-lg p-4">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {message.content}
                      </p>
                      {message.audio && (
                        <div className="mt-3">
                          <audio controls src={message.audio} className="w-full" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      )}

      {messages.length === 0 && !showAddMessage && (
        <div className="text-center py-12">
          <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No messages yet</h3>
          <p className="text-gray-500">Start by adding your first heartfelt message</p>
        </div>
      )}
    </div>
  );
};

function VoiceRecorder({ onSave }) {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new window.MediaRecorder(stream);
    chunksRef.current = [];
    mediaRecorderRef.current.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      // convert to data URL so it's persistent and allowed by CSP (data:)
      const toDataUrl = (b) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(b);
      });
      try {
        const dataUrl = await toDataUrl(blob);
        setAudioUrl(dataUrl);
        onSave(dataUrl);
      } catch (err) {
        console.error('Failed to convert audio to data URL', err);
      }
    };
    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <div className="flex gap-2 items-center">
      {!recording ? (
        <button type="button" onClick={startRecording} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">Start Recording</button>
      ) : (
        <button type="button" onClick={stopRecording} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Stop & Save</button>
      )}
      {audioUrl && <audio controls src={audioUrl} className="ml-2" />}
    </div>
  );
}

export default MessageEditor;


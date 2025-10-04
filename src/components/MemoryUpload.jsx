import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Image, Video, FileText, Plus, Eye, Trash2 } from 'lucide-react';

const MemoryUpload = ({ selectedTheme, onMemoriesChange, className = '' }) => {
  const [memories, setMemories] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [previewMemory, setPreviewMemory] = useState(null);
  const fileInputRef = useRef(null);

  const handleMemoriesUpdate = useCallback((newMemories) => {
    setMemories(newMemories);
    onMemoriesChange(newMemories);
  }, [onMemoriesChange]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files.filter(file => {
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');
      const isValidSize = file.size <= 50 * 1024 * 1024; // 50MB limit
      return (isImage || isVideo) && isValidSize;
    });

    const newMemories = validFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      type: file.type.startsWith('image/') ? 'image' : 'video',
      name: file.name,
      size: file.size,
      url: URL.createObjectURL(file),
      caption: '',
      order: memories.length
    }));

    handleMemoriesUpdate([...memories, ...newMemories]);
  };

  const removeMemory = (id) => {
    const updatedMemories = memories.filter(memory => memory.id !== id);
    handleMemoriesUpdate(updatedMemories);
  };

  const updateCaption = (id, caption) => {
    const updatedMemories = memories.map(memory =>
      memory.id === id ? { ...memory, caption } : memory
    );
    handleMemoriesUpdate(updatedMemories);
  };

  const reorderMemories = (fromIndex, toIndex) => {
    const updatedMemories = [...memories];
    const [movedMemory] = updatedMemories.splice(fromIndex, 1);
    updatedMemories.splice(toIndex, 0, movedMemory);
    
    // Update order property
    updatedMemories.forEach((memory, index) => {
      memory.order = index;
    });
    
    handleMemoriesUpdate(updatedMemories);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
          <Upload className="w-6 h-6" style={{ color: themeColors.primary }} />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Add Your Memories
          </h2>
        </div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Upload photos, videos, and heartfelt messages. Our intuitive editor makes it easy to arrange your memories into a stunning digital experience.
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer
          ${isDragOver 
            ? 'border-purple-500 bg-purple-50 scale-105' 
            : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'
          }
          ${themeColors.cardBg} backdrop-blur-sm
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <motion.div
          animate={{ scale: isDragOver ? 1.1 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex justify-center mb-4">
            <div className={`p-4 rounded-full ${isDragOver ? 'bg-purple-100' : 'bg-gray-100'}`}>
              <Upload className={`w-8 h-8 ${isDragOver ? 'text-purple-600' : 'text-gray-400'}`} />
            </div>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {isDragOver ? 'Drop your memories here!' : 'Upload Your Photos & Videos'}
          </h3>
          
          <p className="text-gray-600 mb-4">
            Drag and drop files here, or click to browse
          </p>
          
          <div className="flex justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Image className="w-4 h-4" />
              <span>Images</span>
            </div>
            <div className="flex items-center gap-1">
              <Video className="w-4 h-4" />
              <span>Videos</span>
            </div>
          </div>
          
          <p className="text-xs text-gray-400 mt-2">
            Maximum file size: 50MB
          </p>
        </motion.div>
      </div>

      {/* Memory Grid */}
      {memories.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-gray-900">
              Your Memories ({memories.length})
            </h3>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add More
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {memories.map((memory, index) => (
                <motion.div
                  key={memory.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className={`relative group ${themeColors.cardBg} backdrop-blur-sm rounded-xl overflow-hidden border border-white/20 shadow-lg`}
                >
                  {/* Media Preview */}
                  <div className="aspect-video bg-gray-100 relative overflow-hidden">
                    {memory.type === 'image' ? (
                      <img
                        src={memory.url}
                        alt={memory.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <video
                        src={memory.url}
                        className="w-full h-full object-cover"
                        muted
                      />
                    )}
                    
                    {/* Overlay Controls */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                      <button
                        onClick={() => setPreviewMemory(memory)}
                        className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeMemory(memory.id)}
                        className="p-2 bg-red-500/80 backdrop-blur-sm rounded-full text-white hover:bg-red-600/80 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Type Indicator */}
                    <div className="absolute top-2 left-2">
                      <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs">
                        {memory.type === 'image' ? (
                          <Image className="w-3 h-3" />
                        ) : (
                          <Video className="w-3 h-3" />
                        )}
                        <span>{memory.type}</span>
                      </div>
                    </div>
                  </div>

                  {/* Memory Info */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 truncate flex-1">
                        {memory.name}
                      </h4>
                      <span className="text-xs text-gray-500 ml-2">
                        {formatFileSize(memory.size)}
                      </span>
                    </div>
                    
                    <textarea
                      placeholder="Add a caption for this memory..."
                      value={memory.caption}
                      onChange={(e) => updateCaption(memory.id, e.target.value)}
                      className="w-full p-2 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      rows={2}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      <AnimatePresence>
        {previewMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setPreviewMemory(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setPreviewMemory(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="aspect-video bg-gray-100">
                {previewMemory.type === 'image' ? (
                  <img
                    src={previewMemory.url}
                    alt={previewMemory.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <video
                    src={previewMemory.url}
                    controls
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {previewMemory.name}
                </h3>
                {previewMemory.caption && (
                  <p className="text-gray-600">
                    {previewMemory.caption}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MemoryUpload;


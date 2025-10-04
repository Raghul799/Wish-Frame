import React from 'react'
import { Sparkles, Heart } from 'lucide-react'

export default function CreateModeModal({ onClose, onSelectMode }) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-lg">
        <h3 className="text-xl font-semibold mb-4">How would you like to create?</h3>
        <p className="text-sm text-gray-600 mb-6">Choose a mode to start building your WishFrame.</p>
        <div className="grid grid-cols-1 gap-4">
          <button onClick={() => onSelectMode('craft')} className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white">
            <Sparkles className="w-5 h-5" />
            Craft your own design
          </button>
          <button onClick={() => onSelectMode('templates')} className="flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200">
            <Heart className="w-5 h-5 text-pink-600" />
            Use a template
          </button>
        </div>
        <div className="mt-4 text-right">
          <button onClick={onClose} className="text-sm text-gray-500">Cancel</button>
        </div>
      </div>
    </div>
  )
}

import React from 'react'
import { getThemeOptions } from '../data/themes.js'

export default function TemplatesModal({ onClose, onSelect }) {
  const themes = getThemeOptions();

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-full max-w-3xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Choose a Template</h3>
          <button onClick={onClose} className="text-sm text-gray-500">Close</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {themes.map((t) => (
            <button key={t.id} onClick={() => onSelect(t.id)} className="border rounded-lg p-4 text-left hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-xl">{t.preview}</div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.description}</div>
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-400">Preview</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

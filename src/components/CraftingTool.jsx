import React, { useState, useRef, useEffect } from 'react';

// Redesigned CraftingTool: left tools, center canvas preview, right properties, bottom toolbar
export default function CraftingTool({ onDesignSave }) {
  const [elements, setElements] = useState([]);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [selectedId, setSelectedId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [device, setDevice] = useState('desktop'); // desktop | mobile
  const [isFullscreen, setIsFullscreen] = useState(false);

  // simple history for undo/redo
  const historyRef = useRef({ past: [], present: null, future: [] });

  // to track object urls created from uploads so we can revoke them on unmount
  const createdUrlsRef = useRef([]);

  useEffect(() => {
    // initialize present
    historyRef.current.present = { elements, bgColor };
    // cleanup on unmount
    return () => {
      createdUrlsRef.current.forEach(u => URL.revokeObjectURL(u));
    };
  }, []);

  const pushHistory = (newState) => {
    const h = historyRef.current;
    h.past.push(h.present);
    h.present = newState;
    h.future = [];
  };

  const applyState = (state) => {
    setElements(state.elements || []);
    setBgColor(state.bgColor || '#ffffff');
  };

  const undo = () => {
    const h = historyRef.current;
    if (h.past.length === 0) return;
    const previous = h.past.pop();
    h.future.unshift(h.present);
    h.present = previous;
    applyState(previous);
  };

  const redo = () => {
    const h = historyRef.current;
    if (h.future.length === 0) return;
    const next = h.future.shift();
    h.past.push(h.present);
    h.present = next;
    applyState(next);
  };

  const addElement = (partial) => {
    const el = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2,8),
      x: 40,
      y: 40,
      width: 200,
      height: 60,
      rotation: 0,
      ...partial
    };
    const next = [...elements, el];
    pushHistory({ elements: next, bgColor });
    setElements(next);
    setSelectedId(el.id);
  };

  const updateElement = (id, patch) => {
    const next = elements.map(e => e.id === id ? { ...e, ...patch } : e);
    pushHistory({ elements: next, bgColor });
    setElements(next);
  };

  const deleteElement = (id) => {
    const next = elements.filter(e => e.id !== id);
    pushHistory({ elements: next, bgColor });
    setElements(next);
    if (selectedId === id) setSelectedId(null);
  };

  const addTemplate = (type) => {
    // quick presets to give users starting point
    if (type === 'romantic') {
      const preset = [
        { type: 'text', text: 'Happy Birthday, My Love', x: 40, y: 40, fontSize: 28, color: '#7c3aed' },
        { type: 'image', src: 'https://via.placeholder.com/600x240?text=Photo', x: 40, y: 100, width: 600, height: 240 }
      ];
      pushHistory({ elements: preset, bgColor: '#fff7fb' });
      setElements(preset); setBgColor('#fff7fb');
      return;
    }
    if (type === 'minimal') {
      const preset = [
        { type: 'text', text: 'A Special Wish', x: 40, y: 40, fontSize: 22, color: '#111827' }
      ];
      pushHistory({ elements: preset, bgColor: '#ffffff' });
      setElements(preset); setBgColor('#ffffff');
      return;
    }
  };

  const fileToDataUrl = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const handleImageUpload = async (file) => {
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      addElement({ type: 'image', src: dataUrl, width: 400, height: 240 });
    } catch (err) {
      console.error('Failed to read image file', err);
    }
  };

  const handleAudioUpload = async (file) => {
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      addElement({ type: 'audio', src: dataUrl, width: 320, height: 50 });
    } catch (err) {
      console.error('Failed to read audio file', err);
    }
  };

  const exportDesign = () => {
    const design = { elements, bgColor, createdAt: new Date().toISOString() };
    onDesignSave && onDesignSave(design);
    // also offer download
    const blob = new Blob([JSON.stringify(design, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wishframe-design.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // UI helpers
  const selected = elements.find(e => e.id === selectedId) || null;

  // drag state refs
  const dragRef = useRef({ dragging: false, id: null, startX: 0, startY: 0, origX: 0, origY: 0 });

  // helper to request fullscreen for canvas container
  const canvasRef = useRef(null);
  const toggleFullscreen = async () => {
    try {
      const el = canvasRef.current;
      if (!el) return;
      if (!document.fullscreenElement) {
        await el.requestFullscreen?.();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen?.();
        setIsFullscreen(false);
      }
    } catch (err) {
      console.warn('Fullscreen toggle failed', err);
    }
  };

  useEffect(() => {
    const handler = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  return (
    <div className="flex gap-3 p-3 h-full" style={{ minHeight: 600 }}>
      {/* Left Sidebar */}
  <aside className="w-48 bg-white/60 border rounded-lg p-2 shadow-sm">
        <h4 className="font-semibold mb-3">Tools</h4>
        <div className="space-y-2">
          <button onClick={() => addTemplate('romantic')} className="w-full text-left px-3 py-2 rounded hover:bg-gray-100">Templates</button>
          <div className="border-t my-2" />
          <button onClick={() => addElement({ type: 'text', text: 'New Text', fontSize: 18, color: '#111827' })} className="w-full text-left px-3 py-2 rounded hover:bg-gray-100">Add Text</button>
          <button onClick={() => addElement({ type: 'shape', shape: 'rectangle', color: '#a78bfa', width: 120, height: 80 })} className="w-full text-left px-3 py-2 rounded hover:bg-gray-100">Add Shape</button>
          <button onClick={() => addElement({ type: 'button', text: 'Call-to-Action', bgColor: '#7c3aed', color: '#fff', width: 180, height: 48 })} className="w-full text-left px-3 py-2 rounded hover:bg-gray-100">Add Button</button>
          <label className="block mt-2 text-sm text-gray-500">Image</label>
          <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e.target.files?.[0])} />
          <label className="block mt-2 text-sm text-gray-500">Audio</label>
          <input type="file" accept="audio/*" onChange={(e) => handleAudioUpload(e.target.files?.[0])} />
          <div className="border-t my-2" />
          <button onClick={() => addElement({ type: 'dataBlock', text: 'Recipient: [Name]', width: 260, height: 60, bgColor: '#fff' })} className="w-full text-left px-3 py-2 rounded hover:bg-gray-100">Add Data Block</button>
          <button onClick={() => addElement({ type: 'spacer', height: 40 })} className="w-full text-left px-3 py-2 rounded hover:bg-gray-100">Add Spacer</button>
        </div>
      </aside>

      {/* Center Canvas */}
      <main className="flex-1 flex flex-col items-center">
        <div className="w-full flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <button onClick={undo} className="px-3 py-1 bg-gray-100 rounded">Undo</button>
            <button onClick={redo} className="px-3 py-1 bg-gray-100 rounded">Redo</button>
            <label className="ml-2 text-sm text-gray-600">Zoom</label>
            <input type="range" min="0.5" max="1.5" step="0.1" value={zoom} onChange={e => setZoom(Number(e.target.value))} />
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setDevice('desktop')} className={`px-3 py-1 rounded ${device==='desktop'?'bg-purple-600 text-white':'bg-gray-100'}`}>Desktop</button>
            <button onClick={() => setDevice('mobile')} className={`px-3 py-1 rounded ${device==='mobile'?'bg-purple-600 text-white':'bg-gray-100'}`}>Mobile</button>
            <button onClick={toggleFullscreen} className={`px-3 py-1 rounded ${isFullscreen ? 'bg-gray-800 text-white' : 'bg-gray-100'}`}>{isFullscreen ? 'Exit Fullscreen' : 'Full Screen'}</button>
          </div>
        </div>

        <div
          ref={canvasRef}
          className={`w-full flex ${isFullscreen ? 'items-center justify-center' : 'justify-center'}`}
          style={{
            background: isFullscreen ? '#000000' : undefined,
            padding: isFullscreen ? 0 : undefined,
            borderRadius: isFullscreen ? 0 : undefined,
            minHeight: isFullscreen ? '100vh' : undefined
          }}>

          <div
            className="mx-auto relative flex-shrink-0"
            style={{
              width: device === 'desktop' ? (isFullscreen ? '90vw' : 900) : 360,
              transform: `scale(${zoom})`,
              transformOrigin: isFullscreen ? 'center center' : 'top left',
              transition: 'width 160ms ease'
            }}>

            <div
              className="relative overflow-hidden"
              style={{
                background: bgColor,
                minHeight: 420,
                width: '100%',
                borderRadius: isFullscreen ? 0 : undefined,
                border: isFullscreen ? 'none' : undefined
              }}>
              {/* canvas elements */}
              {elements.map(el => (
                <div
                  key={el.id}
                  onClick={(e) => { e.stopPropagation(); setSelectedId(el.id); }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    // start dragging
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clientX = e.clientX;
                    const clientY = e.clientY;
                    dragRef.current = {
                      dragging: true,
                      id: el.id,
                      startX: clientX,
                      startY: clientY,
                      origX: el.x,
                      origY: el.y
                    };
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (!dragRef.current.dragging || dragRef.current.id !== el.id) return;
                    e.stopPropagation();
                    // compute delta in screen coords, convert by current zoom
                    const dx = (e.clientX - dragRef.current.startX) / zoom;
                    const dy = (e.clientY - dragRef.current.startY) / zoom;
                    const nextX = Math.max(0, Math.round(dragRef.current.origX + dx));
                    const nextY = Math.max(0, Math.round(dragRef.current.origY + dy));
                    // update element position live without pushing history every move
                    setElements(prev => prev.map(it => it.id === el.id ? { ...it, x: nextX, y: nextY } : it));
                  }}
                  onPointerUp={(e) => {
                    if (dragRef.current.id !== el.id) return;
                    e.stopPropagation();
                    // finish drag: push history
                    const final = elements.find(it => it.id === el.id);
                    pushHistory({ elements: elements.map(it => it.id === el.id ? { ...it, x: final?.x ?? el.x, y: final?.y ?? el.y } : it), bgColor });
                    dragRef.current = { dragging: false, id: null, startX: 0, startY: 0, origX: 0, origY: 0 };
                    try { e.currentTarget.releasePointerCapture?.(e.pointerId); } catch (err) { }
                  }}
                  style={{
                    position: 'absolute',
                    left: el.x,
                    top: el.y,
                    width: el.width,
                    height: el.height,
                    transform: `rotate(${el.rotation || 0}deg)`,
                    cursor: 'grab',
                    boxShadow: selectedId === el.id ? '0 0 0 3px rgba(124,58,237,0.15)' : 'none'
                  }}
                  className="flex items-center justify-center"
                >
                  {el.type === 'text' && (
                    <div style={{ fontSize: el.fontSize || 16, color: el.color || '#111827', fontWeight: el.fontWeight || '600' }}>{el.text}</div>
                  )}
                  {el.type === 'image' && (
                    <img src={el.src} alt={el.alt || ''} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: el.borderRadius || 6 }} />
                  )}
                  {el.type === 'shape' && (
                    <div style={{ width: '100%', height: '100%', background: el.color || '#a78bfa', borderRadius: el.shape === 'circle' ? '50%' : (el.borderRadius || 6) }} />
                  )}
                  {el.type === 'button' && (
                    <button style={{ width: '100%', height: '100%', background: el.bgColor || '#7c3aed', color: el.color || '#fff', borderRadius: el.borderRadius || 8 }}>{el.text}</button>
                  )}
                  {el.type === 'audio' && (
                    <audio controls src={el.src} style={{ width: '100%' }} />
                  )}
                  {el.type === 'dataBlock' && (
                    <div style={{ width: '100%', height: '100%', background: el.bgColor || '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{el.text}</div>
                  )}
                </div>
              ))}

              {/* click canvas to deselect */}
              <div onClick={() => setSelectedId(null)} style={{ position: 'absolute', inset: 0 }} />
            </div>
          </div>
        </div>

        {/* bottom toolbar */}
        <div className="w-full mt-3 flex justify-end">
          <button onClick={exportDesign} className="px-4 py-2 bg-green-600 text-white rounded-lg">Save / Export</button>
        </div>
      </main>

      {/* Right Properties Panel */}
      <aside className="w-80 bg-white/60 border rounded-lg p-4 shadow-sm">
        <h4 className="font-semibold mb-3">Properties</h4>
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600">Canvas Background</label>
            <input type="color" value={bgColor} onChange={e => { pushHistory({ elements, bgColor: e.target.value }); setBgColor(e.target.value); }} />
          </div>

          {selected ? (
            <div className="border-t pt-3">
              <div className="flex justify-between items-center mb-2">
                <div className="font-medium">Selected</div>
                <button onClick={() => deleteElement(selected.id)} className="text-sm text-red-500">Delete</button>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-600">Type: {selected.type}</label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-xs text-gray-500">X</label>
                  <input type="number" value={selected.x} onChange={e => updateElement(selected.id, { x: Number(e.target.value) })} className="p-1 border rounded" />
                  <label className="text-xs text-gray-500">Y</label>
                  <input type="number" value={selected.y} onChange={e => updateElement(selected.id, { y: Number(e.target.value) })} className="p-1 border rounded" />
                  <label className="text-xs text-gray-500">W</label>
                  <input type="number" value={selected.width} onChange={e => updateElement(selected.id, { width: Number(e.target.value) })} className="p-1 border rounded" />
                  <label className="text-xs text-gray-500">H</label>
                  <input type="number" value={selected.height} onChange={e => updateElement(selected.id, { height: Number(e.target.value) })} className="p-1 border rounded" />
                </div>

                {selected.type === 'text' && (
                  <>
                    <label className="text-sm text-gray-600">Text</label>
                    <input value={selected.text} onChange={e => updateElement(selected.id, { text: e.target.value })} className="w-full p-2 border rounded" />
                    <label className="text-sm text-gray-600">Font Size</label>
                    <input type="number" value={selected.fontSize || 16} onChange={e => updateElement(selected.id, { fontSize: Number(e.target.value) })} className="w-full p-2 border rounded" />
                    <label className="text-sm text-gray-600">Color</label>
                    <input type="color" value={selected.color || '#111827'} onChange={e => updateElement(selected.id, { color: e.target.value })} />
                  </>
                )}

                {selected.type === 'image' && (
                  <>
                    <label className="text-sm text-gray-600">Alt Text</label>
                    <input value={selected.alt || ''} onChange={e => updateElement(selected.id, { alt: e.target.value })} className="w-full p-2 border rounded" />
                    <label className="text-sm text-gray-600">Replace Image</label>
                    <input type="file" accept="image/*" onChange={(e) => {
                      const f = e.target.files?.[0]; if (!f) return; const url = URL.createObjectURL(f); createdUrlsRef.current.push(url); updateElement(selected.id, { src: url });
                    }} />
                  </>
                )}

                {selected.type === 'audio' && (
                  <>
                    <label className="text-sm text-gray-600">Replace Audio</label>
                    <input type="file" accept="audio/*" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const url = URL.createObjectURL(f); createdUrlsRef.current.push(url); updateElement(selected.id, { src: url }); }} />
                  </>
                )}

                {selected.type === 'button' && (
                  <>
                    <label className="text-sm text-gray-600">Text</label>
                    <input value={selected.text} onChange={e => updateElement(selected.id, { text: e.target.value })} className="w-full p-2 border rounded" />
                    <label className="text-sm text-gray-600">Background</label>
                    <input type="color" value={selected.bgColor || '#7c3aed'} onChange={e => updateElement(selected.id, { bgColor: e.target.value })} />
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="text-sm text-gray-500">Select an element on the canvas to edit its properties.</div>
          )}
        </div>
      </aside>
    </div>
  );
}

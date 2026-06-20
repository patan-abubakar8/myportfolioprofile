import React from 'react';

const DECORATIONS = [
  // Text code symbols
  { id: 'd1', type: 'text', text: '{}', top: '28%', left: '15%', className: 'decor-zinc animate-float-reverse text-5xl font-mono' },
  { id: 'd2', type: 'text', text: '</>', top: '62%', left: '12%', className: 'decor-emerald animate-float-slow text-4xl font-mono' },
  { id: 'd3', type: 'text', text: '[]', top: '88%', left: '48%', className: 'decor-zinc animate-float-slow text-4xl font-mono' },
  { id: 'd4', type: 'text', text: '=>', top: '52%', left: '72%', className: 'decor-cyan animate-float-slow text-3xl font-mono' },

  // Abstract shapes
  { id: 's1', type: 'shape', shape: 'circle', top: '8%', left: '28%', className: 'w-16 h-16 border border-dashed rounded-full decor-emerald animate-float-slow' },
  { id: 's2', type: 'shape', shape: 'triangle', top: '55%', left: '52%', className: 'w-12 h-12 decor-zinc animate-float-reverse opacity-75' },
  { id: 's3', type: 'shape', shape: 'square', top: '82%', left: '18%', className: 'w-10 h-10 border border-solid rounded-lg rotate-12 decor-cyan animate-float-medium' },
  { id: 's4', type: 'shape', shape: 'square', top: '35%', left: '92%', className: 'w-12 h-12 border border-dashed rounded-md rotate-45 decor-emerald animate-float-slow' }
];

const renderTriangle = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full stroke-current fill-none stroke-[1.5]" style={{ strokeDasharray: '4 4' }}>
    <polygon points="50,15 90,85 10,85" />
  </svg>
);

const DecorationItem = ({ item }) => {
  const style = { top: item.top, left: item.left };
  
  if (item.type === 'text') {
    return (
      <span style={style} className={`decor-item ${item.className}`}>
        {item.text}
      </span>
    );
  }
  
  if (item.type === 'shape') {
    return (
      <span style={style} className={`decor-item ${item.className}`}>
        {item.shape === 'triangle' && renderTriangle()}
      </span>
    );
  }

  return null;
};

const BackgroundDecorations = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {DECORATIONS.map((item) => (
        <DecorationItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default BackgroundDecorations;

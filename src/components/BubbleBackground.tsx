import React from 'react';

export const BubbleBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1] opacity-20">
      <div className="bubble w-24 h-24 top-20 left-10" />
      <div className="bubble w-40 h-40 bottom-20 right-10" style={{ animationDelay: '2s' }} />
      <div className="bubble w-12 h-12 top-1/2 left-1/3" style={{ animationDelay: '4s' }} />
      <div className="bubble w-32 h-32 top-1/4 right-1/4" style={{ animationDelay: '1s' }} />
    </div>
  );
};

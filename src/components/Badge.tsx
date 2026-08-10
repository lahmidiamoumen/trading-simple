import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'danger' | 'warning' | 'neutral' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral' }) => {
  const baseClasses = 'inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider whitespace-nowrap';
  
  const variants = {
    success: 'bg-[#00C07622] text-[#00C076] border border-[#00C07644]',
    danger: 'bg-[#FF4D4D11] text-[#FF4D4D] border border-[#FF4D4D44]',
    warning: 'bg-[#FFB00022] text-[#FFB000] border border-[#FFB00044]',
    neutral: 'bg-gray-800 text-gray-400 border border-gray-700',
    info: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  };

  return (
    <span className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </span>
  );
};

export const getSentimentBadge = (sentiment: string) => {
  const s = sentiment.toLowerCase();
  if (s.includes('bullish') || s.includes('long') || s.includes('up') || s.includes('confirmed')) return <Badge variant="success">{sentiment}</Badge>;
  if (s.includes('bearish') || s.includes('short') || s.includes('down')) return <Badge variant="danger">{sentiment}</Badge>;
  if (s.includes('wait') || s.includes('warning') || s.includes('medium')) return <Badge variant="warning">{sentiment}</Badge>;
  if (s.includes('high')) return <Badge variant="info">{sentiment}</Badge>;
  return <Badge variant="neutral">{sentiment}</Badge>;
};

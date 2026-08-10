import React from 'react';

export const Card = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-[#151921] border border-gray-800 rounded-lg flex flex-col overflow-hidden ${className}`}>
    {children}
  </div>
);

export const CardHeader = ({ title, icon: Icon, action }: { title: string, icon?: any, action?: React.ReactNode }) => (
  <div className="p-2 flex justify-between items-center border-b border-gray-800 bg-[#1C212B]">
    <div className="flex items-center gap-2">
      {Icon && <Icon className="w-3 h-3 text-gray-400" />}
      <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{title}</h3>
    </div>
    {action && <div>{action}</div>}
  </div>
);

export const CardContent = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`p-3 ${className}`}>
    {children}
  </div>
);

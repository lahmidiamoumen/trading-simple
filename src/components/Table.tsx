import React from 'react';

interface TableProps {
  headers: string[];
  children: React.ReactNode;
}

export const Table: React.FC<TableProps> = ({ headers, children }) => (
  <div className="w-full overflow-x-auto">
    <table className="w-full text-[11px] text-left">
      <thead>
        <tr className="text-[10px] text-gray-500">
          {headers.map((h, i) => (
            <th key={i} className="pb-1.5 pt-1 px-2 font-mono uppercase tracking-wider whitespace-nowrap">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="font-mono text-gray-300">
        {children}
      </tbody>
    </table>
  </div>
);

export const TableRow = ({ children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
  <tr className="border-t border-gray-800 hover:bg-[#1C212B] transition-colors" {...props}>
    {children}
  </tr>
);

export const TableCell = ({ children, className = '', ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
  <td className={`py-1.5 px-2 align-middle ${className}`} {...props}>
    {children}
  </td>
);

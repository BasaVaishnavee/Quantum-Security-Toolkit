import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

export const Table = ({
  columns, // array of { header: string, accessor: string, render?: function, sortable?: boolean }
  data, // array of items
  searchPlaceholder = "Search records...",
  searchField = "", // field name to search on, if empty search is hidden
  onRowClick,
  className = ""
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");

  // Handle sort toggling
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Filter data based on search term
  const filteredData = data.filter(item => {
    if (!searchField || !searchTerm) return true;
    const val = item[searchField];
    if (val === undefined || val === null) return false;
    return val.toString().toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Sort filtered data
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortField) return 0;
    const aVal = a[sortField];
    const bVal = b[sortField];

    if (aVal === undefined || bVal === undefined) return 0;

    if (typeof aVal === 'string') {
      return sortDirection === "asc" 
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    } else {
      return sortDirection === "asc" 
        ? aVal - bVal
        : bVal - aVal;
    }
  });

  return (
    <div className={`w-full flex flex-col ${className}`}>
      {/* Search Header */}
      {searchField && (
        <div className="flex justify-between items-center mb-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950/60 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyber-accent focus:ring-1 focus:ring-cyber-accent transition-all duration-300 font-mono"
            />
          </div>
          <span className="text-xs font-mono text-slate-400">
            Results: {sortedData.length} of {data.length}
          </span>
        </div>
      )}

      {/* Responsive Table Container */}
      <div className="overflow-x-auto w-full rounded-lg border border-slate-800/80 bg-slate-950/30 backdrop-blur-md shadow-inner">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/60 text-slate-400 font-mono tracking-wider text-xs">
              {columns.map((col, index) => (
                <th
                  key={index}
                  onClick={() => col.sortable && handleSort(col.accessor)}
                  className={`py-3 px-4 font-semibold ${col.sortable ? 'cursor-pointer hover:text-white select-none' : ''}`}
                >
                  <div className="flex items-center gap-1.5">
                    {col.header}
                    {col.sortable && sortField === col.accessor && (
                      sortDirection === "asc" ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850/60">
            {sortedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-8 text-slate-500 font-mono">
                  No records match the active query parameters.
                </td>
              </tr>
            ) : (
              sortedData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={`
                    transition-all duration-200 border-b border-slate-900
                    ${onRowClick ? 'cursor-pointer hover:bg-cyber-primary/5 hover:border-l-2 hover:border-l-cyber-accent' : 'hover:bg-slate-900/30'}
                  `}
                >
                  {columns.map((col, colIndex) => (
                    <td key={colIndex} className="py-3 px-4 text-slate-300 font-mono text-xs">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

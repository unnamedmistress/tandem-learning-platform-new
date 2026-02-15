"use client";

import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  compact?: boolean;
}

export function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  compact = false
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  if (totalPages <= 1) return null;
  
  const getPageNumbers = () => {
    const delta = compact ? 1 : 2;
    const range = [];
    const rangeWithDots = [];
    
    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }
    
    if (currentPage - delta > 2) {
      rangeWithDots.push(1, 'left-ellipsis');
    } else {
      rangeWithDots.push(1);
    }
    
    rangeWithDots.push(...range);
    
    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('right-ellipsis', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }
    
    return rangeWithDots;
  };
  
  return (
    <div className={`flex items-center justify-center ${compact ? 'py-4' : 'py-8'}`}>
      <nav className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`flex items-center justify-center rounded-xl transition-all ${
            compact 
              ? 'w-8 h-8 text-sm' 
              : 'w-10 h-10'
          } ${
            currentPage === 1
              ? 'opacity-50 cursor-not-allowed bg-white/5 text-gray-500'
              : 'bg-white/5 text-white hover:bg-white/10 hover:border-cyan-400/30 border border-white/10'
          }`}
          aria-label="Previous page"
        >
          <ChevronLeft className={compact ? "w-4 h-4" : "w-5 h-5"} />
        </button>
        
        {getPageNumbers().map((page, index) => {
          if (page === 'left-ellipsis' || page === 'right-ellipsis') {
            return (
              <span
                key={`ellipsis-${index}`}
                className={`flex items-center justify-center rounded-xl ${
                  compact 
                    ? 'w-8 h-8 text-sm' 
                    : 'w-10 h-10'
                } bg-white/5 text-gray-500 border border-white/10`}
              >
                <MoreHorizontal className={compact ? "w-4 h-4" : "w-5 h-5"} />
              </span>
            );
          }
          
          const pageNum = page as number;
          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`flex items-center justify-center rounded-xl transition-all ${
                compact 
                  ? 'w-8 h-8 text-sm' 
                  : 'w-10 h-10'
              } ${
                currentPage === pageNum
                  ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-white font-bold'
                  : 'bg-white/5 text-white hover:bg-white/10 hover:border-cyan-400/30 border border-white/10'
              }`}
              aria-label={`Page ${pageNum}`}
              aria-current={currentPage === pageNum ? "page" : undefined}
            >
              {pageNum}
            </button>
          );
        })}
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`flex items-center justify-center rounded-xl transition-all ${
            compact 
              ? 'w-8 h-8 text-sm' 
              : 'w-10 h-10'
          } ${
            currentPage === totalPages
              ? 'opacity-50 cursor-not-allowed bg-white/5 text-gray-500'
              : 'bg-white/5 text-white hover:bg-white/10 hover:border-cyan-400/30 border border-white/10'
          }`}
          aria-label="Next page"
        >
          <ChevronRight className={compact ? "w-4 h-4" : "w-5 h-5"} />
        </button>
      </nav>
      
      {!compact && (
        <div className="ml-6 text-sm text-gray-400 hidden sm:block">
          Showing <span className="font-medium text-white">{(currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span className="font-medium text-white">{totalItems}</span> items
        </div>
      )}
    </div>
  );
}
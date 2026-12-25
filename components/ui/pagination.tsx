// app/components/ui/Pagination.tsx
import React from 'react';
import { View, Text } from 'react-native';
import Button from './button';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange 
}: PaginationProps) {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      pages.push(1);
      
      if (start > 2) {
        pages.push('ellipsis');
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (end < totalPages - 1) {
        pages.push('ellipsis');
      }
      
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
      {/* Previous Button */}
      <Button
        variant="outline"
        size="sm"
        onPress={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        style={{ paddingHorizontal: 12, flexDirection: 'row', gap: 4 }}
      >
        ‹ Previous
      </Button>

      {/* Page Numbers */}
      {pageNumbers.map((page, index) => {
        if (page === 'ellipsis') {
          return (
            <View key={`ellipsis-${index}`} style={{ paddingHorizontal: 8 }}>
              <Text style={{ fontSize: 16, color: '#9CA3AF' }}>...</Text>
            </View>
          );
        }
        
        return (
          <Button
            key={page}
            variant={currentPage === page ? 'outline' : 'ghost'}
            size="sm"
            onPress={() => onPageChange(page as number)}
            style={{ minWidth: 36, height: 32 }}
          >
            {page}
          </Button>
        );
      })}

      {/* Next Button */}
      <Button
        variant="outline"
        size="sm"
        onPress={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        style={{ paddingHorizontal: 12, flexDirection: 'row', gap: 4 }}
      >
        Next ›
      </Button>
    </View>
  );
}
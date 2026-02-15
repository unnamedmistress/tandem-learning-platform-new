"use client";

import { useState, useEffect } from 'react';

export function useCompactMode() {
  const [isCompact, setIsCompact] = useState<boolean>(false);
  
  useEffect(() => {
    // Load from localStorage on mount
    const saved = localStorage.getItem('tandem-compact-mode');
    if (saved !== null) {
      setIsCompact(saved === 'true');
    } else {
      // Default to false (normal mode)
      setIsCompact(false);
    }
  }, []);
  
  const toggleCompactMode = () => {
    const newValue = !isCompact;
    setIsCompact(newValue);
    localStorage.setItem('tandem-compact-mode', String(newValue));
  };
  
  const setCompactMode = (value: boolean) => {
    setIsCompact(value);
    localStorage.setItem('tandem-compact-mode', String(value));
  };
  
  return {
    isCompact,
    toggleCompactMode,
    setCompactMode
  };
}
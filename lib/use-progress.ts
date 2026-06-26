'use client';

import { useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'roadmap-progress';

function readStorage(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeStorage(data: Record<string, boolean>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // storage not available
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setProgress(readStorage());
  }, []);

  const toggleNode = useCallback((id: string) => {
    setProgress((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeStorage(next);
      return next;
    });
  }, []);

  const isComplete = useCallback(
    (id: string) => progress[id] === true,
    [progress],
  );

  const completedCount = useCallback(
    (ids: string[]) => ids.filter((id) => progress[id] === true).length,
    [progress],
  );

  return { isComplete, toggleNode, completedCount, allProgress: progress };
}

import { BlogPost } from "./gemini";

const HISTORY_KEY = "blog-generator-history";

export interface HistoryItem extends BlogPost {
  id: string;
  timestamp: number;
  prompt: string;
}

export function saveToHistory(post: BlogPost, prompt: string): void {
  const history = getHistory();
  const newItem: HistoryItem = {
    ...post,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    prompt,
  };
  
  // Keep only the last 20 items
  const updatedHistory = [newItem, ...history].slice(0, 20);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
}

export function getHistory(): HistoryItem[] {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load history", e);
    return [];
  }
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}

export function deleteFromHistory(id: string): void {
  const history = getHistory();
  const updatedHistory = history.filter(item => item.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
}

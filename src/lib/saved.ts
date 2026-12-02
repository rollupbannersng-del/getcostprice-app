import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import type { Post } from './api';

const KEY = 'gcp-saved-articles';

type SavedMap = Record<string, Post & { savedAt: number }>;

let memory: SavedMap | null = null;
const listeners = new Set<() => void>();

async function load(): Promise<SavedMap> {
  if (memory) return memory;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    memory = raw ? (JSON.parse(raw) as SavedMap) : {};
  } catch {
    memory = {};
  }
  return memory;
}

async function persist(next: SavedMap) {
  memory = next;
  listeners.forEach((l) => l());
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or unavailable: the in-memory copy still works this session.
  }
}

export async function toggleSaved(post: Post): Promise<boolean> {
  const map = { ...(await load()) };
  const key = String(post.id);
  if (map[key]) {
    delete map[key];
    await persist(map);
    return false;
  }
  map[key] = { ...post, savedAt: Date.now() };
  await persist(map);
  return true;
}

export async function getSavedPost(id: number): Promise<Post | null> {
  const map = await load();
  return map[String(id)] ?? null;
}

/** Saved articles, newest first. Re-renders whenever the list changes. */
export function useSaved() {
  const [items, setItems] = useState<Array<Post & { savedAt: number }>>([]);
  const refresh = useCallback(async () => {
    const map = await load();
    setItems(Object.values(map).sort((a, b) => b.savedAt - a.savedAt));
  }, []);
  useEffect(() => {
    refresh();
    listeners.add(refresh);
    return () => {
      listeners.delete(refresh);
    };
  }, [refresh]);
  return items;
}

export function useIsSaved(id: number | undefined) {
  const items = useSaved();
  return id !== undefined && items.some((p) => p.id === id);
}

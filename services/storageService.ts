
import { STORAGE_KEYS } from '../constants';
import { UserProfile, Connection, ChestItem, ChatMessage } from '../types';

export const storageService = {
  getUser: (): UserProfile | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },
  setUser: (user: UserProfile) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  getConnections: (): Connection[] => {
    const data = localStorage.getItem(STORAGE_KEYS.CONNECTIONS);
    return data ? JSON.parse(data) : [];
  },
  setConnections: (connections: Connection[]) => {
    localStorage.setItem(STORAGE_KEYS.CONNECTIONS, JSON.stringify(connections));
  },
  getChest: (): ChestItem[] => {
    const data = localStorage.getItem(STORAGE_KEYS.CHEST);
    return data ? JSON.parse(data) : [];
  },
  setChest: (chest: ChestItem[]) => {
    localStorage.setItem(STORAGE_KEYS.CHEST, JSON.stringify(chest));
  },
  getMessages: (connectionId: string): ChatMessage[] => {
    const key = `${STORAGE_KEYS.MESSAGES}_${connectionId}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },
  saveMessage: (connectionId: string, message: ChatMessage) => {
    const key = `${STORAGE_KEYS.MESSAGES}_${connectionId}`;
    const existing = storageService.getMessages(connectionId);
    const updated = [...existing, message];
    localStorage.setItem(key, JSON.stringify(updated));
  }
};

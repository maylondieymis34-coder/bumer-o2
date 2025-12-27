
export interface UserProfile {
  id: string;
  name: string;
  bio: string;
  photo: string;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Connection {
  userId: string;
  lastMessage?: string;
  timestamp: number;
}

export interface ChestItem {
  userId: string;
  until: number; // timestamp until when it's blocked
}

export enum AppScreen {
  SPLASH = 'SPLASH',
  REGISTER = 'REGISTER',
  FEED = 'FEED',
  CONNECTIONS = 'CONNECTIONS',
  CHAT = 'CHAT',
  CHEST = 'CHEST',
  PROFILE = 'PROFILE'
}

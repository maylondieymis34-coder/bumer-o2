
import { UserProfile } from './types';

export const COLORS = {
  primary: '#FF8C42',
  secondary: '#FF4D8F',
  dark: '#1e293b',
  light: '#f8fafc',
};

export const MOCK_PROFILES: UserProfile[] = [
  {
    id: '1',
    name: 'Amanda Silva',
    bio: 'Apaixonada por viagens e café. ☕️✈️',
    photo: 'https://picsum.photos/seed/amanda/400/600',
    createdAt: Date.now()
  },
  {
    id: '2',
    name: 'Bruno Gomes',
    bio: 'Desenvolvedor e amante de trilhas. 💻⛰️',
    photo: 'https://picsum.photos/seed/bruno/400/600',
    createdAt: Date.now()
  },
  {
    id: '3',
    name: 'Carla Rocha',
    bio: 'Artista plástica e dog lover. 🎨🐶',
    photo: 'https://picsum.photos/seed/carla/400/600',
    createdAt: Date.now()
  },
  {
    id: '4',
    name: 'Diego Lima',
    bio: 'Surfista e fotógrafo amador. 🌊📸',
    photo: 'https://picsum.photos/seed/diego/400/600',
    createdAt: Date.now()
  },
  {
    id: '5',
    name: 'Fernanda Luz',
    bio: 'Yoga e meditação todo dia. 🧘‍♀️✨',
    photo: 'https://picsum.photos/seed/fernanda/400/600',
    createdAt: Date.now()
  }
];

export const STORAGE_KEYS = {
  USER: 'bumer_user',
  CONNECTIONS: 'bumer_connections',
  CHEST: 'bumer_chest',
  MESSAGES: 'bumer_messages'
};

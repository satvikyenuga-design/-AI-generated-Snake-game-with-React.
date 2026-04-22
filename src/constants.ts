
export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  coverUrl: string;
}

export const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI Voyager',
    duration: '3:45',
    coverUrl: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=600&h=600&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Neon Drift',
    artist: 'Synth Mind',
    duration: '4:20',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&h=300&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'Ether Core',
    duration: '2:55',
    coverUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=300&h=300&auto=format&fit=crop',
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [{ x: 10, y: 10 }];
export const INITIAL_DIRECTION = { x: 0, y: -1 };
export const GAME_SPEED = 150;

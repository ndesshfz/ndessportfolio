export type Project = {
  number: string;
  name: string;
  category: string;
  year: string;
  description: string;
  technologies: string[];
  status?: string;
  visual: 'sonora' | 'notchly' | 'selyux' | 'lyricflow';
};

export const projects: Project[] = [
  {
    number: '01', name: 'SONORA', category: 'DESKTOP / MUSIC', year: '—',
    description: 'A macOS music companion with a floating mini-player, now-playing information, and familiar controls in a refined translucent interface.',
    technologies: ['—'], visual: 'sonora',
  },
  {
    number: '02', name: 'NOTCHLY', category: 'DESKTOP / EXPERIMENT', year: '—',
    description: 'An experimental macOS notch inspired by the dynamic island, with expressive animated eyes and interactive system elements.',
    technologies: ['—'], visual: 'notchly',
  },
  {
    number: '03', name: 'SELYUXSMP', category: 'WEB / GAME SERVER', year: '—',
    description: 'A Minecraft server ecosystem and digital storefront spanning website development, interface design, and deployment infrastructure.',
    technologies: ['—'], visual: 'selyux',
  },
  {
    number: '04', name: 'LYRICFLOW', category: 'DESKTOP / CONCEPT', year: 'ARCHIVED',
    description: 'An archived desktop music application concept exploring synchronized lyrics and immersive listening.',
    technologies: ['CONCEPT STUDY'], status: 'ARCHIVED EXPERIMENT', visual: 'lyricflow',
  },
];

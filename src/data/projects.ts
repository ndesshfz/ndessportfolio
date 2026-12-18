export type ProjectStatus = 'ACTIVE' | 'ARCHIVED' | 'EXPERIMENTAL';

export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  tier: 'featured' | 'secondary';
  visual: 'selyux' | 'lyricflow' | 'ndess' | 'sonora' | 'notchly';
  /** Leave unset when unknown: the badge is simply not shown. */
  status?: ProjectStatus;
  /** Only technologies that can be shown in the project itself. */
  technologies: string[];
  /** Optional. Nothing renders until a real value is supplied. */
  repo?: string;
  live?: string;
  /** Paths under /public, e.g. '/projects/selyux-1.webp'. */
  screenshots?: string[];
};

export const projects: Project[] = [
  {
    number: '01', name: 'SelyuxSMP Store V2', category: 'WEB / GAME SERVER STORE', tier: 'featured', status: 'ACTIVE',
    description: 'A redesign of the SelyuxSMP Minecraft server storefront, bringing ranks, shop and checkout together on one page.',
    technologies: [], visual: 'selyux',
    screenshots: ['/projects/selyuxsmp-home.webp'],
  },
  {
    number: '02', name: 'LyricFlow', category: 'DESKTOP / MUSIC CONCEPT', tier: 'featured', status: 'ARCHIVED',
    description: 'An archived desktop music application concept exploring synchronized lyrics and immersive listening.',
    technologies: [], visual: 'lyricflow',
  },
  {
    number: '03', name: 'ndess Portfolio', category: 'WEB / PORTFOLIO', tier: 'secondary', status: 'ACTIVE',
    description: 'This site: an editorial scrapbook with a global layer of moving technology logos.',
    technologies: ['Next.js', 'React', 'TypeScript', 'CSS'], visual: 'ndess',
    repo: 'https://github.com/ndesshfz/ndessportfolio',
  },
  {
    number: '04', name: 'SONORA', category: 'DESKTOP / MUSIC', tier: 'secondary',
    description: 'A macOS music companion with a floating mini-player, now-playing information and familiar controls in a translucent interface.',
    technologies: [], visual: 'sonora',
  },
  {
    number: '05', name: 'NOTCHLY', category: 'DESKTOP / EXPERIMENT', tier: 'secondary', status: 'EXPERIMENTAL',
    description: 'An experimental macOS notch inspired by the dynamic island, with animated eyes and interactive system elements.',
    technologies: [], visual: 'notchly',
  },
];

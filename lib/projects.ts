export interface Project {
  name: string
  description: string
  url: string
  /** Path to the locally hosted preview image in /public/projects. */
  image: string
  /** Intrinsic pixel dimensions of the preview image, used to reserve space. */
  imageWidth: number
  imageHeight: number
  /** Schema.org type used for this project in structured data. */
  schemaType?: 'SoftwareApplication' | 'WebApplication' | 'CreativeWork'
  /** Schema.org applicationCategory, only for application/software projects. */
  applicationCategory?: string
  /** Schema.org operatingSystem, only where the platform is accurate. */
  operatingSystem?: string
  /** Schema.org creativeWorkStatus, only for known statuses. */
  status?: string
  /** Schema.org genre for non-application creative works. */
  genre?: string
  /** Technologies used by the project, as stated by the project author. */
  techStack?: string[]
}

export const PROJECTS: Project[] = [
  {
    name: 's0',
    description: 'Fast CLI subdomain finder built with Bun.',
    url: 'https://github.com/sancho1952007/s0',
    image: '/projects/s0.jpg',
    imageWidth: 1000,
    imageHeight: 648,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'SecurityApplication',
    techStack: ['Bun', 'MongoDB', 'Redis', 'Expo'],
  },
  {
    name: 'Postily',
    description: 'Creator-focused next-generation social media platform (under development).',
    url: 'https://postily.social',
    image: '/projects/postily.jpg',
    imageWidth: 1000,
    imageHeight: 525,
    schemaType: 'WebApplication',
    applicationCategory: 'SocialNetworkingApplication',
    operatingSystem: 'Any',
    status: 'Under development',
    techStack: ['Bun', 'MongoDB', 'Redis', 'Expo', 'Elysia'],
  },
  {
    name: 'Bunserv',
    description: 'High-performance, minimalist static file server CLI built with Bun.',
    url: 'https://github.com/sancho1952007/bunserv',
    image: '/projects/bunserv.jpg',
    imageWidth: 1000,
    imageHeight: 438,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'DeveloperApplication',
    techStack: ['Bun', 'CLI'],
  },
  {
    name: 'VibedIn',
    description: 'Connect with like-minded users on X based on shared interests.',
    url: 'https://vibedin.sg-app.com',
    image: '/projects/vibedin.jpg',
    imageWidth: 1000,
    imageHeight: 487,
    schemaType: 'WebApplication',
    applicationCategory: 'SocialNetworkingApplication',
    operatingSystem: 'Any',
    techStack: ['Bun', 'MongoDB', 'Webhooks', 'X API'],
  },
  {
    name: 'Serverbay',
    description: 'Marketplace for VPS, VDS, and dedicated servers across individual and commercial sellers.',
    url: 'https://serverbay.sg-app.com',
    image: '/projects/serverbay.jpg',
    imageWidth: 1000,
    imageHeight: 1000,
    schemaType: 'WebApplication',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    techStack: ['Bun', 'MongoDB', 'Next.js'],
  },
  {
    name: 'Smart Notes',
    description: 'Real-time collaborative cloud notepad with rich text support (shut down).',
    url: 'https://smart-notes.sg-app.com',
    image: '/projects/smart-notes.jpg',
    imageWidth: 1000,
    imageHeight: 473,
    schemaType: 'WebApplication',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'Any',
    status: 'Discontinued',
    techStack: ['Node.js', 'MongoDB', 'WebSockets'],
  },
  {
    name: 'SG Apps',
    description: 'Portfolio and hub for my custom-built applications.',
    url: 'https://sg-app.com',
    image: '/projects/sg-apps.jpg',
    imageWidth: 1000,
    imageHeight: 613,
    schemaType: 'CreativeWork',
    genre: 'Website'
  },
  {
    name: 'Tiles Game',
    description: 'Lightweight, casual browser game.',
    url: 'https://sg-app.com/Tiles-Game/',
    image: '/projects/tiles-game.jpg',
    imageWidth: 690,
    imageHeight: 1000,
    schemaType: 'WebApplication',
    applicationCategory: 'GameApplication',
    operatingSystem: 'Any',
    techStack: ['HTML', 'CSS', 'JS'],
  },
  {
    name: 'Encli',
    description: 'Cross-platform CLI file encryption and decryption utility.',
    url: 'https://github.com/sancho1952007/Encli',
    image: '/projects/encli.jpg',
    imageWidth: 1000,
    imageHeight: 529,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'UtilitiesApplication',
    techStack: ['Node.js', 'CLI'],
  },
  {
    name: 'Clokie',
    description: 'An amazing customizable clock to be kept on display.',
    url: 'https://sancho1952007.github.io/Clokie/',
    image: '/projects/clokie.jpg',
    imageWidth: 1000,
    imageHeight: 458,
    schemaType: 'WebApplication',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    techStack: ['HTML', 'CSS', 'JS'],
  },
  {
    name: 'AOS Web',
    description: 'An OS-like system made only with web technology.',
    url: 'https://sancho1952007.github.io/AOS-Web/',
    image: '/projects/aos-web.jpg',
    imageWidth: 1000,
    imageHeight: 465,
    schemaType: 'WebApplication',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    techStack: ['HTML', 'CSS', 'JS'],
  },
  {
    name: 'Modern GUI',
    description: 'A beautiful window replacement for Tkinter (Python) apps.',
    url: 'https://github.com/sancho1952007/Modern-GUI-v3.0',
    image: '/projects/modern-gui.jpg',
    imageWidth: 1000,
    imageHeight: 675,
    schemaType: 'SoftwareApplication',
    applicationCategory: 'DeveloperApplication',
    techStack: ['Python', 'Tkinter'],
  },
  {
    name: 'iPhone 11 Clone',
    description: 'An iPhone 11 Pro made using only HTML & CSS.',
    url: 'https://sancho1952007.github.io/iPhone-11-Clone/',
    image: '/projects/iphone-11-clone.jpg',
    imageWidth: 582,
    imageHeight: 1000,
    schemaType: 'CreativeWork',
    genre: 'Front-end demo',
    techStack: ['HTML', 'CSS'],
  },
]

// Lookup index built once so slug resolution is O(1) instead of a linear scan
// repeated on every open/navigation.
const PROJECTS_BY_SLUG = new Map(
  PROJECTS.map((project) => [project.name.trim().toLowerCase(), project])
)

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

/** Resolves a raw or percent-encoded project slug to its project. */
export function findProject(slug: string | null | undefined): Project | null {
  if (!slug) return null
  return PROJECTS_BY_SLUG.get(safeDecode(slug).trim().toLowerCase()) ?? null
}

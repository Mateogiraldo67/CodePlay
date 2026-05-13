export interface WorldMeta {
  slug: string
  primaryColor: string
  secondaryColor: string
  emoji: string
  region: string
}

export const WORLDS_META: Record<string, WorldMeta> = {
  'variables-y-tipos': {
    slug: 'variables-y-tipos',
    primaryColor: '#F5C518',
    secondaryColor: '#0D1B2A',
    emoji: '🌿',
    region: 'Amazonía',
  },
  'estructuras-de-control': {
    slug: 'estructuras-de-control',
    primaryColor: '#CE1126',
    secondaryColor: '#0D1B2A',
    emoji: '🏔️',
    region: 'Andes',
  },
  funciones: {
    slug: 'funciones',
    primaryColor: '#003087',
    secondaryColor: '#F5C518',
    emoji: '🌊',
    region: 'Pacífico',
  },
  arreglos: {
    slug: 'arreglos',
    primaryColor: '#228B22',
    secondaryColor: '#F5C518',
    emoji: '🦜',
    region: 'Llanos',
  },
  objetos: {
    slug: 'objetos',
    primaryColor: '#8B4513',
    secondaryColor: '#F5C518',
    emoji: '🏛️',
    region: 'Caribe',
  },
}

export const WORLD_META_FALLBACK: WorldMeta = {
  slug: 'unknown',
  primaryColor: '#0D1B2A',
  secondaryColor: '#F5C518',
  emoji: '⭐',
  region: 'Colombia',
}

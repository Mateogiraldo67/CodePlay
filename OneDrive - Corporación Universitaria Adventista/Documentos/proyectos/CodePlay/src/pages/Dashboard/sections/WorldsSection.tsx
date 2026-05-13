import { WorldCard } from '../../../components/dashboard/WorldCard/WorldCard'
import type { World, WorldStatus } from '../../../types/world.types'

interface MockWorld extends World {
  status: WorldStatus
  completedLevels: number
  totalLevels: number
}

const MOCK_WORLDS: MockWorld[] = [
  {
    id: '1',
    slug: 'variables-y-tipos',
    name: 'Variables y Tipos',
    description: 'Aprende a declarar variables, tipos de datos y cómo la memoria guarda tus datos en la Amazonía colombiana.',
    orderIndex: 1,
    iconUrl: null,
    isPublished: true,
    status: 'completed',
    completedLevels: 8,
    totalLevels: 8,
  },
  {
    id: '2',
    slug: 'estructuras-de-control',
    name: 'Estructuras de Control',
    description: 'Domina condicionales y bucles mientras escalarás los Andes. ¡El camino te reta en cada paso!',
    orderIndex: 2,
    iconUrl: null,
    isPublished: true,
    status: 'in-progress',
    completedLevels: 3,
    totalLevels: 10,
  },
  {
    id: '3',
    slug: 'funciones',
    name: 'Funciones',
    description: 'Crea bloques de código reutilizables navegando las corrientes del Pacífico colombiano.',
    orderIndex: 3,
    iconUrl: null,
    isPublished: true,
    status: 'locked',
    completedLevels: 0,
    totalLevels: 10,
  },
  {
    id: '4',
    slug: 'arreglos',
    name: 'Arreglos',
    description: 'Organiza colecciones de datos mientras exploras los Llanos Orientales junto a jagüares y garzas.',
    orderIndex: 4,
    iconUrl: null,
    isPublished: true,
    status: 'locked',
    completedLevels: 0,
    totalLevels: 12,
  },
  {
    id: '5',
    slug: 'objetos',
    name: 'Objetos',
    description: 'Modela el mundo real con objetos y propiedades desde las costas del Caribe colombiano.',
    orderIndex: 5,
    iconUrl: null,
    isPublished: true,
    status: 'locked',
    completedLevels: 0,
    totalLevels: 12,
  },
  {
    id: '6',
    slug: 'manejo-de-archivos',
    name: 'Manejo de Archivos',
    description: 'Lee y escribe archivos navegando por los bosques nublados de Colombia.',
    orderIndex: 6,
    iconUrl: null,
    isPublished: true,
    status: 'locked',
    completedLevels: 0,
    totalLevels: 8,
  },
  {
    id: '7',
    slug: 'programacion-orientada-objetos',
    name: 'Programación Orientada a Objetos',
    description: 'Domina la POO mientras descubres los secretos del Eje Cafetero colombiano.',
    orderIndex: 7,
    iconUrl: null,
    isPublished: true,
    status: 'locked',
    completedLevels: 0,
    totalLevels: 15,
  },
  {
    id: '8',
    slug: 'algoritmos-avanzados',
    name: 'Algoritmos Avanzados',
    description: 'Aprende algoritmos complejos explorando la biodiversidad de Colombia.',
    orderIndex: 8,
    iconUrl: null,
    isPublished: true,
    status: 'locked',
    completedLevels: 0,
    totalLevels: 12,
  },
  {
    id: '9',
    slug: 'bases-de-datos',
    name: 'Bases de Datos',
    description: 'Crea y consulta bases de datos como los cenotes colombianos guardan agua.',
    orderIndex: 9,
    iconUrl: null,
    isPublished: true,
    status: 'locked',
    completedLevels: 0,
    totalLevels: 14,
  },
  {
    id: '10',
    slug: 'proyecto-final',
    name: 'Proyecto Final',
    description: 'Crea un proyecto completo integrando todo lo aprendido en una aventura única por Colombia.',
    orderIndex: 10,
    iconUrl: null,
    isPublished: true,
    status: 'locked',
    completedLevels: 0,
    totalLevels: 20,
  },
]

export function WorldsSection() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-black text-white">Mundos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOCK_WORLDS.map((world) => (
          <WorldCard
            key={world.id}
            world={world}
            status={world.status}
            completedLevels={world.completedLevels}
            totalLevels={world.totalLevels}
          />
        ))}
      </div>
    </section>
  )
}

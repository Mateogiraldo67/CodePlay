import { useEffect, useState } from 'react'
import type { PostgrestError } from '@supabase/supabase-js'
import { getWorlds, getLevelsByWorld } from '../services/worlds.service'
import type { World, Level } from '../types/world.types'

export function useWorlds() {
  const [worlds, setWorlds] = useState<World[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<PostgrestError | null>(null)

  useEffect(() => {
    setIsLoading(true)
    getWorlds().then(({ data, error: err }) => {
      setWorlds(data)
      setError(err)
      setIsLoading(false)
    })
  }, [])

  async function fetchLevels(worldId: string): Promise<Level[]> {
    const { data } = await getLevelsByWorld(worldId)
    return data
  }

  return { worlds, isLoading, error, fetchLevels }
}

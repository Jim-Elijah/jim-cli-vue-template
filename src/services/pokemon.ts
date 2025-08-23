import type {
  APIEvolutionChain,
  APIPokemon,
  APIPokemonSpecies,
  PokemonDetail,
  APIPokemonItem,
  EvolutionTrigger,
  EvolutionDetails,
} from '@/types/pokemon'

const POKE_API_BASE = 'https://pokeapi.co/api/v2'

export async function request<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init)
  return response.json()
}

// by now, there are 1302 pokemons
// but we only need number of 'limit' that is 1024 for grid display because
// 1. some pokemon images which are located by pokemon id are not available
// 2. index and url may not correspond in /POKE_API/pokemon/?limit=1400&offset=0
// for example, when index exceeds 1024, the url becomes more than 10000 which is expected to be index + 1
export async function getPokemonList(limit: number = 1024, offset: number = 0) {
  const params = new URLSearchParams({ limit, offset } as unknown as Record<
    string,
    string
  >).toString()
  return request<{ count: number; results: Array<APIPokemonItem> }>(
    `${POKE_API_BASE}/pokemon?${params}`,
  )
}

export async function getPokemonByIdOrName(name: string | number) {
  if (typeof name === 'number') {
    return request<APIPokemon>(`${POKE_API_BASE}/pokemon/${name}`)
  }
  return request<APIPokemon>(`${POKE_API_BASE}/pokemon/${name.toLowerCase()}`)
}

export async function getPokemonSpecies(url: string) {
  return request<APIPokemonSpecies>(url)
}

export async function getPokemonDetails(id: number): Promise<PokemonDetail> {
  // 获取属性
  const { name, height, weight, abilities, types, forms, stats, species } =
    await getPokemonByIdOrName(id)

  // 额外获取进化信息（从 species 端点）
  const { evolution_chain, color } = await getPokemonSpecies(species.url)

  const evolutions = await getEvolutions(evolution_chain.url)
  return {
    id,
    height,
    name,
    weight,
    abilities,
    types,
    forms,
    stats,
    evolutions,
    speciesColor: color.name,
  }
}

async function getEvolutions(evolutionChainUrl: string) {
  const { chain } = await request<APIEvolutionChain>(evolutionChainUrl)
  const evolutions = []
  let current = chain
  while (current) {
    const { evolution_details, species, evolves_to } = current
    // only consider single chain evolution
    const { item, held_item, trigger, trade_species } = evolution_details[0] || {}
    const evolutionTrigger: EvolutionTrigger = {
      ...trigger,
      value: '?',
    }
    // more handler can be added here
    // https://pokeapi.co/api/v2/evolution-trigger
    switch (trigger?.name) {
      case 'level-up':
        const level_up_keys = [
          'min_level',
          'min_happiness',
          'min_beauty',
          'min_affection',
          'known_move',
        ] as Array<
          keyof Pick<
            EvolutionDetails,
            'min_level' | 'min_happiness' | 'min_beauty' | 'min_affection' | 'known_move'
          >
        >
        const tmp = {
          name: '',
          value: '',
        }
        level_up_keys.forEach((key) => {
          // take the first truthy value as level-up value
          const value = evolution_details[0][key]
          if (value) {
            // handle min_xxx
            if (typeof value === 'number') {
              tmp.name = key.split('_')[1]
              tmp.value = `${value}+`
            } else {
              // handle known_move
              tmp.name = key.split('_').join(' ')
              tmp.value = value.name || '?'
            }
          }
        })
        console.log('level-up:', tmp)
        Object.assign(evolutionTrigger, tmp)
        break
      case 'held-item':
        Object.assign(evolutionTrigger, { name: 'held', value: held_item.name || '?' })
        break
      case 'use-item':
        Object.assign(evolutionTrigger, { name: 'use', value: item.name || '?' })
        break
      case 'trade':
        let value = ''
        if (held_item) {
          value += held_item.name
        }
        if (trade_species) {
          value += `with ${trade_species.name}`
        }
        Object.assign(evolutionTrigger, { name: 'trade', value: value || '?' })
        break
      default:
    }

    const { id, types } = await getPokemonByIdOrName(species.name)
    console.log('getEvolutions', id, evolutionTrigger)
    evolutions.push({ ...species, trigger: evolutionTrigger, id, types })
    current = evolves_to[0]
  }
  return evolutions
}

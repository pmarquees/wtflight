export interface Airport {
  iata: string
  icao: string
  name: string
  city: string
  country: string
  countryCode: string
  position: {
    latitude: number
    longitude: number
  }
  timezone?: string
  elevation?: number
}

export interface Country {
  code: string
  name: string
  bounds?: {
    north: number
    south: number
    east: number
    west: number
  }
}

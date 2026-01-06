import { Airport } from './airport'

export interface Position {
  latitude: number
  longitude: number
  altitude?: number
  timestamp?: number
}

export interface Flight {
  id: string
  callsign: string
  airline: {
    name: string
    iata: string
    icao: string
  }
  aircraft: {
    registration: string
    model: string
    type: string
  }
  origin: Airport
  destination: Airport
  currentPosition: Position
  flightPath: Position[]
  altitude: number
  speed: number
  heading: number
  timestamp: number
}

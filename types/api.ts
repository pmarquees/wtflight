import { Flight } from './flight'
import { Airport } from './airport'
import { ScoreBreakdown, Guess } from './game'

export interface FlightResponse {
  success: boolean
  flight?: Flight
  error?: string
}

export interface AirportSearchResponse {
  success: boolean
  airports: Airport[]
  error?: string
}

export interface ScoreRequest {
  guess: Guess
  actualDestination: Airport
  timeTaken: number
  difficulty: 'easy' | 'hard'
}

export interface ScoreResponse {
  success: boolean
  result?: ScoreBreakdown & { correct: boolean; distance?: number }
  error?: string
}

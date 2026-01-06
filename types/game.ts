import { Flight } from './flight'
import { Airport } from './airport'

export type DifficultyLevel = 'easy' | 'hard'
export type GameStatus = 'setup' | 'playing' | 'review' | 'finished'

export interface GameConfig {
  difficulty: DifficultyLevel
  totalRounds: number
}

export interface GameState {
  config: GameConfig
  currentRound: number
  rounds: RoundState[]
  totalScore: number
  status: GameStatus
}

export interface RoundState {
  roundNumber: number
  flight: Flight
  guess: Guess | null
  result: RoundResult | null
  startTime: number
  endTime?: number
}

export interface Guess {
  type: 'country' | 'airport'
  countryCode?: string
  airport?: Airport
  timestamp: number
}

export interface RoundResult {
  correct: boolean
  score: number
  distance?: number
  actualDestination: Airport
  timeTaken: number
}

export interface ScoreBreakdown {
  baseScore: number
  timeBonus: number
  difficultyMultiplier: number
  total: number
}

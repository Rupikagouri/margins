import type { GridId } from './themes'

export type Role = 'student' | 'professional'

export interface User {
  id: string
  email: string
  name: string
  role: Role
}

export interface Task {
  id: string
  text: string
  done: boolean
  scope: 'day' | 'week'
  key: string // YYYY-MM-DD (day) or the Monday of the week (week)
  tag: number | null
  starred: boolean
  order: number
  doneAt?: string
}

export interface Check {
  id: string
  text: string
  done: boolean
  due?: string
}

export interface Goal {
  id: string
  title: string
  why: string
  category: string
  tag: number
  target?: string
  milestones: Check[]
  createdAt: string
  fromRoadmap?: string
}

export interface Plan {
  id: string
  title: string
  kind: 'study' | 'work'
  template: string
  start: string
  end: string
  tag: number
  steps: Check[]
  notes: string
  createdAt: string
}

export interface PlacedSticker {
  id: string
  kind: string
  x: number // 0..1 of the page width
  y: number // 0..1 of the page height
  rot: number
  scale: number
}

export interface Prefs {
  theme: string
  grid: GridId
  stickers: boolean
  name: string
  role: Role
}

export interface AppData {
  tasks: Task[]
  goals: Goal[]
  plans: Plan[]
  roadmaps: Record<string, { started: string; done: string[] }>
  stickers: Record<string, PlacedSticker[]>
  notes: Record<string, string>
  prefs: Prefs
}

export type DataKey = keyof AppData

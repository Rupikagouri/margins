import type { Role } from '../lib/types'

export interface PlanTemplate {
  id: string
  role: Role
  title: string
  blurb: string
  days: number
  steps: string[]
}

export const PLAN_TEMPLATES: PlanTemplate[] = [
  {
    id: 'semester', role: 'student', title: 'Semester study plan', blurb: 'Spread every subject across the term.', days: 120,
    steps: ['List subjects and exam dates', 'Collect the syllabus for each subject', 'Plan weekly revision slots', 'Mid-term review', 'Make a final revision timetable'],
  },
  {
    id: 'exam', role: 'student', title: 'Exam countdown', blurb: 'A focused sprint to one exam.', days: 21,
    steps: ['Rate every topic', 'Make flashcards for weak topics', 'Timed past paper #1', 'Timed past paper #2', 'Final light review'],
  },
  {
    id: 'assignment', role: 'student', title: 'Assignment / project', blurb: 'Break a big submission into steps.', days: 14,
    steps: ['Read the brief and the rubric', 'Research and outline', 'First draft', 'Get feedback', 'Final edit and submit'],
  },
  {
    id: 'okrs', role: 'professional', title: 'Quarterly OKRs', blurb: 'Objectives and key results for the quarter.', days: 90,
    steps: ['Draft 2–3 objectives', 'Define measurable key results', 'Align with your manager', 'Month 1 check-in', 'Month 2 check-in', 'Quarter review'],
  },
  {
    id: 'launch', role: 'professional', title: 'Project launch', blurb: 'From kickoff to release.', days: 45,
    steps: ['Kickoff and scope', 'Design review', 'Build', 'QA and fixes', 'Launch announcement', 'Post-launch retro'],
  },
  {
    id: 'sprint', role: 'professional', title: '30-day skill sprint', blurb: 'Learn one skill in a month.', days: 30,
    steps: ['Pick the skill and the outcome you want', 'Find one primary resource', 'Practise daily for week 1', 'Build a small project', 'Share what you learned'],
  },
]

export const GOAL_CATEGORIES = ['Learning', 'Career', 'Health', 'Personal', 'Finance', 'Creative']

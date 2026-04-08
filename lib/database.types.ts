export type Student = {
  id: string
  name: string
  email: string
  class_code: string
  founder_type: string
  founder_motto: string
  total_xp: number
  current_arena: number
  district_id: string | null
  created_at: string
}

export type Module = {
  id: number
  title: string
  arena: number
  xp_reward: number
  badge_name: string
  tracker_jacker_risk: 'LOW' | 'MEDIUM' | 'HIGH' | 'NONE'
}

export type Submission = {
  id: string
  student_id: string
  module_id: number
  submission_url: string
  reflection: string
  xp_earned: number
  status: 'pending' | 'approved' | 'revision'
  submitted_at: string
}

export type District = {
  id: string
  name: string
  class_code: string
  teacher_id: string
  total_xp: number
}

export type Badge = {
  id: string
  student_id: string
  module_id: number
  badge_name: string
  earned_at: string
}

export type Teacher = {
  id: string
  name: string
  email: string
  class_code: string
}

export type ActiveTrackerJacker = {
  id: string
  class_code: string
  challenge_id: string
  message: string
  active: boolean
  launched_at: string
}

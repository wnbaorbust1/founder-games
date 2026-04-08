import type { Module } from './database.types'

export const MODULES: Module[] = [
  { id: 1,  title: 'Welcome to The Founder Games', arena: 1, xp_reward: 200,  badge_name: 'Pioneer',                tracker_jacker_risk: 'LOW'    },
  { id: 2,  title: 'Identify Your Niche',           arena: 1, xp_reward: 250,  badge_name: 'Scout',                  tracker_jacker_risk: 'LOW'    },
  { id: 3,  title: 'Map Your Audience',             arena: 1, xp_reward: 300,  badge_name: 'Strategist',             tracker_jacker_risk: 'MEDIUM' },
  { id: 4,  title: 'Research AI Tools',             arena: 1, xp_reward: 300,  badge_name: 'Tech Scout',             tracker_jacker_risk: 'MEDIUM' },
  { id: 5,  title: 'Set SMART Goals',               arena: 1, xp_reward: 250,  badge_name: 'Strategist',             tracker_jacker_risk: 'LOW'    },
  { id: 6,  title: 'Design Your MVP',               arena: 1, xp_reward: 350,  badge_name: 'Architect',              tracker_jacker_risk: 'HIGH'   },
  { id: 7,  title: 'Week 1 Reflection',             arena: 1, xp_reward: 200,  badge_name: 'Reflector',              tracker_jacker_risk: 'LOW'    },
  { id: 8,  title: 'Prompt Engineering 101',        arena: 2, xp_reward: 350,  badge_name: 'Prompt Master',          tracker_jacker_risk: 'MEDIUM' },
  { id: 9,  title: 'Data Collection Strategy',      arena: 2, xp_reward: 350,  badge_name: 'Intelligence',           tracker_jacker_risk: 'HIGH'   },
  { id: 10, title: 'Build Your First Prototype',    arena: 2, xp_reward: 400,  badge_name: 'Builder',                tracker_jacker_risk: 'HIGH'   },
  { id: 11, title: 'User Testing Basics',           arena: 2, xp_reward: 350,  badge_name: 'Analyst',                tracker_jacker_risk: 'MEDIUM' },
  { id: 12, title: 'Iterate and Improve',           arena: 2, xp_reward: 350,  badge_name: 'Adapter',                tracker_jacker_risk: 'HIGH'   },
  { id: 13, title: 'AI Ethics and Responsibility',  arena: 2, xp_reward: 300,  badge_name: 'Guardian',               tracker_jacker_risk: 'LOW'    },
  { id: 14, title: 'Week 2 Reflection',             arena: 2, xp_reward: 200,  badge_name: 'Veteran',                tracker_jacker_risk: 'LOW'    },
  { id: 15, title: 'Scale Your Solution',           arena: 3, xp_reward: 400,  badge_name: 'Architect',              tracker_jacker_risk: 'HIGH'   },
  { id: 16, title: 'Integration Strategies',        arena: 3, xp_reward: 400,  badge_name: 'Engineer',               tracker_jacker_risk: 'HIGH'   },
  { id: 17, title: 'Automation Deep Dive',          arena: 3, xp_reward: 400,  badge_name: 'Automation',             tracker_jacker_risk: 'HIGH'   },
  { id: 18, title: 'Performance Optimization',      arena: 3, xp_reward: 400,  badge_name: 'Optimizer',              tracker_jacker_risk: 'HIGH'   },
  { id: 19, title: 'Security and Privacy',          arena: 3, xp_reward: 350,  badge_name: 'Guardian',               tracker_jacker_risk: 'LOW'    },
  { id: 20, title: 'Documentation',                 arena: 3, xp_reward: 350,  badge_name: 'Scholar',                tracker_jacker_risk: 'MEDIUM' },
  { id: 21, title: 'Week 3 Reflection',             arena: 3, xp_reward: 200,  badge_name: 'Warrior',                tracker_jacker_risk: 'LOW'    },
  { id: 22, title: 'Marketing Your AI',             arena: 4, xp_reward: 450,  badge_name: 'Herald',                 tracker_jacker_risk: 'MEDIUM' },
  { id: 23, title: 'Pricing Strategies',            arena: 4, xp_reward: 450,  badge_name: 'Economist',              tracker_jacker_risk: 'HIGH'   },
  { id: 24, title: 'Launch Preparation',            arena: 4, xp_reward: 450,  badge_name: 'Commander',              tracker_jacker_risk: 'MEDIUM' },
  { id: 25, title: 'Soft Launch',                   arena: 4, xp_reward: 500,  badge_name: 'Pioneer',                tracker_jacker_risk: 'HIGH'   },
  { id: 26, title: 'Gather Launch Feedback',        arena: 4, xp_reward: 450,  badge_name: 'Oracle',                 tracker_jacker_risk: 'MEDIUM' },
  { id: 27, title: 'Final Refinements',             arena: 4, xp_reward: 400,  badge_name: 'Craftsman',              tracker_jacker_risk: 'LOW'    },
  { id: 28, title: 'Full Launch Day',               arena: 4, xp_reward: 600,  badge_name: 'Champion',               tracker_jacker_risk: 'NONE'   },
  { id: 29, title: 'Post-Launch Analysis',          arena: 4, xp_reward: 500,  badge_name: 'Analyst',                tracker_jacker_risk: 'LOW'    },
  { id: 30, title: 'Celebrate and Plan Ahead',      arena: 4, xp_reward: 1000, badge_name: 'Founder Games Champion', tracker_jacker_risk: 'NONE'   },
]

export type ArenaMeta = {
  number: number
  name: string
  subtitle: string
  color: string        // Tailwind bg class
  textColor: string    // Tailwind text class
  borderColor: string  // Tailwind border class
  totalXp: number
}

export const ARENA_META: ArenaMeta[] = [
  {
    number: 1,
    name: 'The Spark',
    subtitle: 'Discover your idea',
    color: 'bg-fg-teal',
    textColor: 'text-fg-teal',
    borderColor: 'border-fg-teal',
    totalXp: 1850,
  },
  {
    number: 2,
    name: 'The Build',
    subtitle: 'Prototype and test',
    color: 'bg-fg-primary',
    textColor: 'text-fg-primary',
    borderColor: 'border-fg-primary',
    totalXp: 2300,
  },
  {
    number: 3,
    name: 'The Scale',
    subtitle: 'Optimize and grow',
    color: 'bg-fg-gold',
    textColor: 'text-fg-gold',
    borderColor: 'border-fg-gold',
    totalXp: 2500,
  },
  {
    number: 4,
    name: 'The Launch',
    subtitle: 'Go to market',
    color: 'bg-fg-red',
    textColor: 'text-fg-red',
    borderColor: 'border-fg-red',
    totalXp: 4800,
  },
]

export const MODULES_BY_ARENA = (arena: number) =>
  MODULES.filter((m) => m.arena === arena)

export const TOTAL_XP = MODULES.reduce((sum, m) => sum + m.xp_reward, 0)

/** XP earned within a given arena from a set of approved module IDs */
export function arenaXpEarned(arenaNumber: number, approvedIds: Set<number>): number {
  return MODULES_BY_ARENA(arenaNumber)
    .filter((m) => approvedIds.has(m.id))
    .reduce((sum, m) => sum + m.xp_reward, 0)
}

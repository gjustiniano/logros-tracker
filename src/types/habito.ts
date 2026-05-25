export type Frequency = 'daily' | 'weekly' | 'mon-fri' | 'weekends';

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  freq: Frequency;
  is_shared: boolean;
  createdDow: number;
  createdAt: string;
}

export interface Goal {
  id: string;
  name: string;
  emoji: string;
  desc?: string;
  done: boolean;
  createdAt: string;
}

export interface Completions {
  [dateKey: string]: {
    [habitId: string]: boolean;
  };
}
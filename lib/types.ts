export interface Goal {
  name: string;
  icon: string;
  target: number;
  deadline: string;
  monthlyTotal: number;
  userContribution: number;
  optimisationSavings: number;
  interestEarned: number;
}

export interface ExistingGoal {
  name: string;
  icon: string;
  current: number;
  target: number;
  percent: number;
}

export interface DashboardGoal {
  name: string;
  icon: string;
  saved: number;
  target: number;
  percent: number;
  monthsRemaining: number;
  userContribution: number;
  optimisationPotential: number;
  interestEarned: number;
  monthlyTotal: number;
}

export interface Subscription {
  name: string;
  logo: string;
  cost: number;
  suggestion: string;
  provider: string;
}

export type Category =
  | "Travel"
  | "Home"
  | "Emergency"
  | "Education"
  | "Car"
  | "Other";

export interface NavItem {
  label: string;
  icon: string;
  href: string;
}

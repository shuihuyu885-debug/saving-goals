import type { Goal, ExistingGoal, DashboardGoal, Subscription, Category } from "@/lib/types";

export const newGoal: Goal = {
  name: "Japan Trip 2025",
  icon: "✈️",
  target: 3000,
  deadline: "June 2026",
  monthlyTotal: 300,
  userContribution: 242,
  optimisationSavings: 40,
  interestEarned: 18,
};

export const existingGoals: ExistingGoal[] = [
  { name: "Japan Trip", icon: "✈️", current: 1360, target: 2000, percent: 68 },
  { name: "Emergency Fund", icon: "🛡️", current: 1750, target: 5000, percent: 35 },
];

export const dashboardGoal: DashboardGoal = {
  name: "Japan Trip 2025",
  icon: "✈️",
  saved: 1860,
  target: 3000,
  percent: 62,
  monthsRemaining: 8,
  userContribution: 242,
  optimisationPotential: 40,
  interestEarned: 18,
  monthlyTotal: 300,
};

export const subscriptions: Subscription[] = [
  {
    name: "Netflix",
    logo: "N",
    cost: 17.99,
    suggestion: "Could be free via Sky TV",
    provider: "Sky TV",
  },
  {
    name: "Spotify",
    logo: "S",
    cost: 17.99,
    suggestion: "Check your provider perks",
    provider: "Provider perks",
  },
  {
    name: "Discovery+",
    logo: "D+",
    cost: 39.99,
    suggestion: "EE customer deal available",
    provider: "EE",
  },
];

export const categories: Category[] = [
  "Travel",
  "Home",
  "Emergency",
  "Education",
  "Car",
  "Other",
];

export const categoryIcons: Record<Category, string> = {
  Travel: "✈️",
  Home: "🏠",
  Emergency: "🛡️",
  Education: "🎓",
  Car: "🚗",
  Other: "⭐",
};

export const goalIcons = ["✈️", "🏠", "🛡️", "🎓", "🚗"];

export const quickAmounts = [25, 50, 100, 250];

export const legalText = `
**1. Agreement to Terms**

By confirming your saving goal, you agree to these Terms of Service. These terms govern your use of the Saving Goals application and associated saving features. Please read them carefully.

You represent that you are at least 18 years of age, have the legal capacity to enter into this agreement, and that all information you provide is accurate, current, and complete.

**2. Authorization and Account Linking**

By connecting your bank account, you authorise Saving Goals to access your account data in read-only mode to analyse your transactions and identify potential savings opportunities. We use FCA-regulated open banking providers and do not store your banking credentials.

Subscription suggestions provided through the app are recommendations only. We do not automatically cancel, modify, or apply changes to any of your subscriptions or financial products without your explicit, separate consent.

**3. Cancellation and Modifications**

You may cancel your saving goal at any time without penalty. Any funds held in your saving goal are returned to your linked account within 3 to 5 business days.

Monthly saving amounts are set by you and can be modified or paused at any time through the app. We are not responsible for any financial consequences resulting from goal cancellation.

**4. Privacy and Data Use**

We process your financial data solely to provide the saving goal features described in this app. We do not sell your data to third parties. Your data is encrypted in transit and at rest using AES-256 encryption.

We retain transaction analysis data for 90 days to provide ongoing optimisation suggestions. You may request deletion of all your data at any time by contacting our support team.

For full details, please review our Privacy Policy available at saving-goals.app/privacy.

**5. Limitation of Liability**

Saving Goals is not a bank and saving goal funds are not covered by FSCS protection unless held via a regulated partner institution. Interest estimates shown are indicative only and not guaranteed.
`;

export type OnboardingStatusValue = 'pending' | 'in_progress' | 'completed';

export type OnboardingTaskKey =
  | 'setup_profile'
  | 'consultation_pricing'
  | 'payout_account'
  | 'expert_documents';

export type OnboardingTaskStatus = 'pending' | 'completed';

export interface OnboardingTaskState {
  status: OnboardingTaskStatus;
  required: boolean;
  completed_at: string | null;
}

export type ExpertOnboardingTasks = Record<
  OnboardingTaskKey,
  OnboardingTaskState
>;

export interface OnboardingStatus {
  id: number;
  expert_id: number;
  status: OnboardingStatusValue;
  tasks: ExpertOnboardingTasks;
  completed_at: string | null;
  onboarding_completed: boolean;
  onboarding_completed_at: string | null;
}

export interface Profession {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  icon: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface Specialization {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  icon: string | null;
  is_active: boolean;
  sort_order: number;
}

export type ApplicationStage =
  | 'saved'
  | 'applied'
  | 'screening'
  | 'technical'
  | 'offer'
  | 'rejected'
  | 'withdrawn';

export interface JobApplication {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly stage: ApplicationStage;
  readonly fitScore: number;
  readonly appliedAt?: string;
  readonly lastContactAt?: string;
  readonly nextFollowUpAt?: string;
  readonly source: 'linkedin' | 'gupy' | 'workana' | 'referral' | 'direct';
}

export interface ApplicationBoard {
  readonly active: readonly JobApplication[];
  readonly needsFollowUp: readonly JobApplication[];
  readonly highPriority: readonly JobApplication[];
  readonly closed: readonly JobApplication[];
}


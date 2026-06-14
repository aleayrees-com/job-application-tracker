import type { ApplicationBoard, JobApplication } from './types.js';

const closedStages = new Set(['rejected', 'withdrawn']);
const activeStages = new Set(['applied', 'screening', 'technical', 'offer']);

const parseDate = (date?: string): number => (date ? new Date(date).getTime() : Number.POSITIVE_INFINITY);

export const isClosed = (application: JobApplication): boolean => closedStages.has(application.stage);

export const needsFollowUp = (application: JobApplication, today: Date): boolean => {
  if (isClosed(application) || !application.nextFollowUpAt) {
    return false;
  }
  return parseDate(application.nextFollowUpAt) <= today.getTime();
};

export const priorityScore = (application: JobApplication, today: Date): number => {
  const stageBoost = application.stage === 'technical' || application.stage === 'offer' ? 20 : 0;
  const followUpBoost = needsFollowUp(application, today) ? 15 : 0;
  const sourceBoost = application.source === 'referral' || application.source === 'direct' ? 10 : 0;
  return application.fitScore + stageBoost + followUpBoost + sourceBoost;
};

export const getApplicationBoard = (
  applications: readonly JobApplication[],
  today: Date,
): ApplicationBoard => {
  const active = applications.filter((application) => activeStages.has(application.stage));
  const closed = applications.filter(isClosed);
  const followUps = active.filter((application) => needsFollowUp(application, today));
  const highPriority = [...active]
    .filter((application) => priorityScore(application, today) >= 80)
    .sort((first, second) => priorityScore(second, today) - priorityScore(first, today));

  return {
    active,
    needsFollowUp: followUps,
    highPriority,
    closed,
  };
};


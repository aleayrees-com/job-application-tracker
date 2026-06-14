import { describe, expect, it } from 'vitest';
import { getApplicationBoard, needsFollowUp, priorityScore } from '../src/board.js';
import type { JobApplication } from '../src/types.js';

const today = new Date('2026-06-14T12:00:00.000Z');

const applications: readonly JobApplication[] = [
  {
    id: 'app-1',
    company: 'Example SaaS',
    role: 'Full Stack Junior',
    stage: 'technical',
    fitScore: 72,
    nextFollowUpAt: '2026-06-13',
    source: 'linkedin',
  },
  {
    id: 'app-2',
    company: 'Automation Studio',
    role: 'n8n Freelancer',
    stage: 'applied',
    fitScore: 68,
    nextFollowUpAt: '2026-06-20',
    source: 'workana',
  },
  {
    id: 'app-3',
    company: 'Closed Company',
    role: 'Frontend',
    stage: 'rejected',
    fitScore: 90,
    source: 'gupy',
  },
];

describe('job application board', () => {
  it('detects applications that need follow-up', () => {
    expect(needsFollowUp(applications[0], today)).toBe(true);
    expect(needsFollowUp(applications[1], today)).toBe(false);
  });

  it('boosts priority by stage and follow-up', () => {
    expect(priorityScore(applications[0], today)).toBe(107);
  });

  it('groups applications into board sections', () => {
    const board = getApplicationBoard(applications, today);

    expect(board.active.map((application) => application.id)).toEqual(['app-1', 'app-2']);
    expect(board.needsFollowUp.map((application) => application.id)).toEqual(['app-1']);
    expect(board.highPriority.map((application) => application.id)).toEqual(['app-1']);
    expect(board.closed.map((application) => application.id)).toEqual(['app-3']);
  });
});


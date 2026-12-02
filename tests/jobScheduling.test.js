import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAcceptedCountsByDate,
  getCandidateWorkDates,
  getDatesBetween,
  getJobDurationDays,
  getJobEndDate,
  isWorkDateRangeAvailable
} from '../src/jobScheduling.js';
import { checkWrite } from '../server/collections.js';

const job = {
  id: 'job-123',
  title: 'Crew Gudang',
  workDate: '2026-12-07',
  workStartDate: '2026-12-07',
  workEndDate: '2026-12-09',
  quota: 2
};

test('computes accepted capacity separately for each date', () => {
  const accepted = [
    { id: 'a', jobId: job.id, status: 'Diterima', workDates: getDatesBetween('2026-12-07', '2026-12-09') },
    { id: 'b', jobId: job.id, status: 'Gaji Cair H+2', workDates: getDatesBetween('2026-12-07', '2026-12-08') },
    { id: 'pending', jobId: job.id, status: 'Pending', workDates: ['2026-12-09'] }
  ];
  const counts = getAcceptedCountsByDate(accepted, job);

  assert.equal(counts.get('2026-12-07'), 2);
  assert.equal(counts.get('2026-12-08'), 2);
  assert.equal(counts.get('2026-12-09'), 1);
  assert.equal(isWorkDateRangeAvailable('2026-12-09', '2026-12-09', job, accepted), true);
  assert.equal(isWorkDateRangeAvailable('2026-12-08', '2026-12-09', job, accepted), false);
});

test('defaults the end date to the start date and rejects invalid ranges', () => {
  assert.deepEqual(getDatesBetween('2026-12-07', ''), []);
  assert.deepEqual(getDatesBetween('2026-12-08', '2026-12-07'), []);
  assert.deepEqual(getDatesBetween('2026-12-07', '2026-12-07'), ['2026-12-07']);
  const singleDayJob = { id: 'single', workDate: '2026-12-07' };
  assert.equal(getJobEndDate(singleDayJob), '2026-12-07');
  assert.deepEqual(getCandidateWorkDates({}, singleDayJob), ['2026-12-07']);
  assert.equal(getJobDurationDays(job), 3);
  assert.equal(
    isWorkDateRangeAvailable('2026-12-07', '2026-12-10', job, []),
    false
  );
});

test('delegates worker application dates and HRD acceptance to server quota checks', async () => {
  const validationCalls = [];
  const ctx = {
    jobOwner: async () => 'hrd-1',
    validateWorkerDates: async (...args) => {
      validationCalls.push(['worker', ...args]);
      return 'quota exceeded';
    },
    validateAcceptedCapacity: async (...args) => {
      validationCalls.push(['hrd', ...args]);
      return 'quota exceeded';
    }
  };
  const worker = { id: 'worker-1', role: 'worker' };
  const hrd = { id: 'hrd-1', role: 'hrd' };
  const pending = { id: 'cand-1', jobId: job.id, workerId: worker.id, status: 'Pending' };
  const accepted = { ...pending, status: 'Diterima' };

  assert.equal(
    await checkWrite('candidates', worker, null, pending, ctx),
    'quota exceeded'
  );
  assert.equal(
    await checkWrite('candidates', hrd, pending, accepted, ctx),
    'quota exceeded'
  );
  assert.equal(validationCalls.length, 2);
});

test('does not recheck capacity when updating an accepted candidate payout', async () => {
  const ctx = {
    jobOwner: async () => 'hrd-1',
    validateAcceptedCapacity: async () => {
      assert.fail('payout updates should not reserve capacity again');
    }
  };
  const hrd = { id: 'hrd-1', role: 'hrd' };
  const accepted = {
    id: 'cand-1',
    jobId: job.id,
    workerId: 'worker-1',
    status: 'Diterima'
  };

  assert.equal(
    await checkWrite(
      'candidates',
      hrd,
      accepted,
      { ...accepted, payoutStatus: 'PROCESSING' },
      ctx
    ),
    null
  );
});

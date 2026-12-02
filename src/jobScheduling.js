export const getJobStartDate = (job) => job?.workStartDate || job?.workDate || '';
export const getJobEndDate = (job) => job?.workEndDate || getJobStartDate(job);
export const getJobDurationDays = (job) =>
  Math.max(1, getDatesBetween(getJobStartDate(job), getJobEndDate(job)).length);

export const getDatesBetween = (startDate, endDate) => {
  if (!startDate || !endDate || endDate < startDate) return [];
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const days = Math.round((end - start) / 86400000);
  if (!Number.isFinite(days) || days < 0 || days > 365) return [];
  return Array.from({ length: days + 1 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(date.getUTCDate() + index);
    return date.toISOString().slice(0, 10);
  });
};

export const getCandidateWorkDates = (candidate, job) => {
  if (Array.isArray(candidate?.workDates) && candidate.workDates.length) {
    return candidate.workDates;
  }
  const start = candidate?.workStartDate || getJobStartDate(job);
  const end = candidate?.workEndDate || start;
  return getDatesBetween(start, end);
};

export const getAcceptedCountsByDate = (candidates, job) => {
  const acceptedStatuses = new Set(['Diterima', 'Gaji Cair H+2', 'Gagal/Pending']);
  const counts = new Map();
  for (const candidate of candidates || []) {
    const belongsToJob = candidate?.jobId
      ? candidate.jobId === job?.id
      : candidate?.roleTarget === job?.title;
    if (!belongsToJob) {
      continue;
    }
    if (!acceptedStatuses.has(candidate.status)) continue;
    for (const date of getCandidateWorkDates(candidate, job)) {
      counts.set(date, (counts.get(date) || 0) + 1);
    }
  }
  return counts;
};

export const isWorkDateRangeAvailable = (
  startDate,
  endDate,
  job,
  candidates
) => {
  const dates = getDatesBetween(startDate, endDate);
  const jobStart = getJobStartDate(job);
  const jobEnd = getJobEndDate(job);
  if (!dates.length || startDate < jobStart || endDate > jobEnd) return false;
  const acceptedCounts = getAcceptedCountsByDate(candidates, job);
  const quota = Number(job?.quota || 0);
  return quota > 0 && dates.every((date) => (acceptedCounts.get(date) || 0) < quota);
};

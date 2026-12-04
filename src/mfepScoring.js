// MFEP criterion scores computed by the system (never typed in by HRD).

export const computeExperienceMfepScore = (experiences) => {
  const list = Array.isArray(experiences) ? experiences : [];
  if (list.length === 0) return 72;
  const hasRichDesc = list.some(
    (item) => String(item?.description || '').trim().length >= 20
  );
  return Math.min(100, 78 + list.length * 8 + (hasRichDesc ? 4 : 0));
};

// Shift-fit score given to every new candidate (same value for self-applied
// and HRD-added candidates).
export const DEFAULT_SHIFT_MFEP_SCORE = 92;

// Required CV + KTP = 95, plus the optional supporting letter = 100.
export const MFEP_DOCUMENT_POINTS = { CV: 45, KTP: 50, 'Surat Pendukung': 5 };
export const computeDocumentMfepScore = (documents) => {
  const types = new Set(
    (Array.isArray(documents) ? documents : []).map((d) => d?.docType)
  );
  return Object.entries(MFEP_DOCUMENT_POINTS).reduce(
    (total, [type, points]) => total + (types.has(type) ? points : 0),
    0
  );
};

// 94 when the candidate lives in the job's municipality, otherwise 84.
export const computeDomicileMfepScore = ({ locationData, city } = {}, job) => {
  const jobLocation = job?.locationData;
  if (locationData?.id && jobLocation?.id) {
    return locationData.id === jobLocation.id ? 94 : 84;
  }
  const candidateText = String(city || '').trim().toLowerCase();
  const jobText = String(job?.location || '').trim().toLowerCase();
  return candidateText &&
    jobText &&
    (candidateText.includes(jobText) || jobText.includes(candidateText))
    ? 94
    : 84;
};

const toMfepScore = (value, fallback) =>
  value === undefined || value === null || value === '' || !Number.isFinite(Number(value))
    ? fallback
    : Math.min(100, Math.max(0, Number(value)));

// Scores for a candidate saved from "Kelola Pelamar". Domicile and documents
// always follow the current data; experience and shift fit are set by the
// system when the candidate is created and kept on later edits.
export const computeApplicantMfepScores = (candidate, job, mode) => {
  const isEdit = mode === 'edit';
  const experienceScore = computeExperienceMfepScore(candidate?.experiences);
  return {
    exp: isEdit ? toMfepScore(candidate?.exp, experienceScore) : experienceScore,
    avail: isEdit
      ? toMfepScore(candidate?.avail, DEFAULT_SHIFT_MFEP_SCORE)
      : DEFAULT_SHIFT_MFEP_SCORE,
    dist: computeDomicileMfepScore(candidate, job),
    doc: computeDocumentMfepScore(candidate?.documents)
  };
};

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeApplicantMfepScores,
  computeDocumentMfepScore,
  computeDomicileMfepScore
} from '../src/mfepScoring.js';

const doc = (docType) => ({ id: docType, docType });
const job = {
  location: 'Kabupaten Bekasi, Jawa Barat',
  locationData: { id: 'jawa-barat-kabupaten-bekasi' }
};

test('document score follows attached files, not HRD input', () => {
  assert.equal(computeDocumentMfepScore([]), 0);
  assert.equal(computeDocumentMfepScore([doc('CV'), doc('KTP')]), 95);
  assert.equal(
    computeDocumentMfepScore([doc('CV'), doc('KTP'), doc('Surat Pendukung')]),
    100
  );
});

test('domicile score compares municipality with the job location', () => {
  assert.equal(
    computeDomicileMfepScore(
      { locationData: { id: 'jawa-barat-kabupaten-bekasi' } },
      job
    ),
    94
  );
  assert.equal(
    computeDomicileMfepScore({ locationData: { id: 'bali-kota-denpasar' } }, job),
    84
  );
});

test('HRD-added candidate without documents cannot get top scores (regression)', () => {
  const scores = computeApplicantMfepScores(
    { exp: 100, avail: 100, dist: 100, doc: 100, documents: [] },
    job,
    'create'
  );
  assert.deepEqual(scores, { exp: 72, avail: 92, dist: 84, doc: 0 });
});

test('editing keeps system-set experience/shift but recomputes documents', () => {
  const scores = computeApplicantMfepScores(
    { exp: 86, avail: 92, documents: [doc('CV'), doc('KTP')] },
    job,
    'edit'
  );
  assert.equal(scores.exp, 86);
  assert.equal(scores.doc, 95);
});

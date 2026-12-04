import test from 'node:test';
import assert from 'node:assert/strict';
import {
  completeLocationData,
  locationDataFor,
  locationDraftFor,
  locationLabelFor,
  locationSelectionFor
} from '../src/locationCatalog.js';

// Mirrors one LocationFields onChange round trip in App.jsx.
const pick = (stored, patch) =>
  locationDraftFor({ ...locationSelectionFor(stored, ''), ...patch });

test('choosing only a province keeps it selected (regression)', () => {
  const stored = pick(null, {
    locationCatalogId: '',
    province: 'Jawa Barat',
    municipality: ''
  });
  assert.equal(locationSelectionFor(stored, '').province, 'Jawa Barat');
  assert.equal(locationSelectionFor(stored, '').locationCatalogId, '');
  // Still incomplete for validation, labels and persistence.
  assert.equal(locationDataFor(locationSelectionFor(stored, '')), null);
  assert.equal(locationLabelFor(stored), '');
  assert.equal(completeLocationData(stored), null);
});

test('province then municipality produces a complete location', () => {
  const afterProvince = pick(null, { province: 'Jawa Barat' });
  const complete = pick(afterProvince, {
    locationCatalogId: 'jawa-barat-kabupaten-bekasi',
    province: 'Jawa Barat',
    municipality: 'Kabupaten Bekasi'
  });
  assert.equal(complete.id, 'jawa-barat-kabupaten-bekasi');
  assert.equal(locationLabelFor(complete), 'Kabupaten Bekasi, Jawa Barat');
  assert.equal(completeLocationData(complete), complete);
});

test('resetting the province select clears the location', () => {
  assert.equal(pick(null, { province: '' }), null);
});

test('a partial draft wins over the legacy city text', () => {
  const draft = locationDraftFor({ province: 'Bali' });
  assert.equal(locationSelectionFor(draft, 'Bekasi').province, 'Bali');
});

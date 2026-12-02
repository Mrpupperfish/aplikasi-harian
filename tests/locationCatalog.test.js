import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INDONESIAN_LOCATIONS,
  INDONESIAN_PROVINCES,
  locationFromLegacyText
} from '../src/locationCatalog.js';

test('provides unique province and municipality IDs for the supplied catalog', () => {
  assert.equal(INDONESIAN_PROVINCES.length, 38);
  assert.equal(INDONESIAN_LOCATIONS.length, 514);
  assert.equal(
    new Set(INDONESIAN_LOCATIONS.map((location) => location.id)).size,
    INDONESIAN_LOCATIONS.length
  );
  assert.ok(
    INDONESIAN_LOCATIONS.every(
      (location) => location.province && location.municipality && location.id
    )
  );
});

test('maps legacy Bekasi and BSD labels to structured municipality data', () => {
  assert.deepEqual(locationFromLegacyText('Bekasi'), {
    locationId: 'jawa-barat-kabupaten-bekasi',
    province: 'Jawa Barat',
    municipality: 'Kabupaten Bekasi',
    locationDetail: ''
  });
  assert.deepEqual(locationFromLegacyText('ICE BSD'), {
    locationId: 'banten-kota-tangerang-selatan',
    province: 'Banten',
    municipality: 'Kota Tangerang Selatan',
    locationDetail: 'BSD'
  });
});

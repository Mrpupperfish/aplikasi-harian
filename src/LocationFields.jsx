import { INDONESIAN_LOCATIONS, INDONESIAN_PROVINCES } from './locationCatalog.js';

const EMPTY_LOCATION = {
  locationCatalogId: '',
  province: '',
  municipality: '',
  locationDetail: ''
};

export default function LocationFields({
  value = EMPTY_LOCATION,
  onChange,
  idPrefix,
  required = false,
  invalid = false
}) {
  const selectedLocation =
    INDONESIAN_LOCATIONS.find(
      (location) => location.id === value.locationCatalogId
    ) ||
    INDONESIAN_LOCATIONS.find(
      (location) =>
        location.province === value.province &&
        location.municipality === value.municipality
    );
  const province = selectedLocation?.province || value.province || '';
  const provinceLocations = INDONESIAN_LOCATIONS.filter(
    (location) => location.province === province
  );
  const change = (patch) =>
    onChange({
      ...EMPTY_LOCATION,
      ...value,
      ...patch
    });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label
          htmlFor={`${idPrefix}Province`}
          className="block text-xs font-semibold mb-1"
          style={{ color: 'var(--text)' }}
        >
          Provinsi{required ? ' *' : ''}
        </label>
        <select
          id={`${idPrefix}Province`}
          required={required}
          data-empty={invalid ? 'true' : 'false'}
          aria-invalid={invalid ? 'true' : 'false'}
          value={province}
          onChange={(event) =>
            change({
              locationCatalogId: '',
              province: event.target.value,
              municipality: ''
            })
          }
          className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border)',
            color: 'var(--text)'
          }}
        >
          <option value="">Pilih provinsi</option>
          {INDONESIAN_PROVINCES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor={`${idPrefix}Municipality`}
          className="block text-xs font-semibold mb-1"
          style={{ color: 'var(--text)' }}
        >
          Kabupaten/Kota{required ? ' *' : ''}
        </label>
        <select
          id={`${idPrefix}Municipality`}
          required={required}
          aria-invalid={invalid ? 'true' : 'false'}
          disabled={!province}
          value={selectedLocation?.id || ''}
          onChange={(event) => {
            const location = provinceLocations.find(
              (item) => item.id === event.target.value
            );
            change({
              locationCatalogId: location?.id || '',
              province: location?.province || province,
              municipality: location?.municipality || ''
            });
          }}
          className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm disabled:opacity-60"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border)',
            color: 'var(--text)'
          }}
        >
          <option value="">Pilih kabupaten/kota</option>
          {provinceLocations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.municipality}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label
          htmlFor={`${idPrefix}Detail`}
          className="block text-xs font-semibold mb-1"
          style={{ color: 'var(--text)' }}
        >
          Detail lokasi (opsional)
        </label>
        <input
          id={`${idPrefix}Detail`}
          type="text"
          value={value.locationDetail || ''}
          onChange={(event) => change({ locationDetail: event.target.value })}
          placeholder="Contoh: Kelurahan, kecamatan, nama gedung atau alamat"
          className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border)',
            color: 'var(--text)'
          }}
        />
      </div>
    </div>
  );
}

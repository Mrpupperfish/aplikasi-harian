// Activity log: one row per registration, login, logout and data change.
import { LABELS, changedKeys } from './collections.js';

const ROLE_LABEL = { worker: 'Pekerja', hrd: 'Instansi' };

export const actorLabel = (actor) =>
  actor ? `${ROLE_LABEL[actor.role] || actor.role} ${actor.email}` : 'Pengunjung';

// Short, readable value for the change list (documents/large values are summarised).
const describeValue = (key, value) => {
  if (value === undefined || value === null) return null;
  if (key === 'documents' && Array.isArray(value)) {
    return value.map((d) => d?.fileName || d?.docType).filter(Boolean).join(', ');
  }
  if (typeof value === 'object') {
    const text = JSON.stringify(value);
    return text.length > 200 ? `${text.slice(0, 200)}…` : value;
  }
  const text = String(value);
  return text.length > 200 ? `${text.slice(0, 200)}…` : value;
};

export const diffForLog = (before, after) => {
  const changes = {};
  for (const key of changedKeys(before, after)) {
    changes[key] = {
      from: describeValue(key, before?.[key]),
      to: describeValue(key, after?.[key])
    };
  }
  return changes;
};

export const summarizeChange = ({ action, collection, name, actor, changes }) => {
  const label = LABELS[collection] || collection;
  const target = name ? ` "${name}"` : '';
  if (action === 'create') return `${actorLabel(actor)} menambahkan ${label}${target}.`;
  if (action === 'delete') return `${actorLabel(actor)} menghapus ${label}${target}.`;
  const fields = Object.keys(changes || {});
  const status = changes?.status;
  if (status) {
    return `${actorLabel(actor)} mengubah status ${label}${target}: ${status.from ?? '-'} → ${status.to ?? '-'}.`;
  }
  return `${actorLabel(actor)} memperbarui ${label}${target} (${fields.join(', ') || 'tanpa perubahan'}).`;
};

export const logActivity = async (
  db,
  { actor = null, email = null, role = null, action, entity = null, entityId = null, summary, changes = null, relatedIds = [] }
) => {
  const related = [...new Set([actor?.id, ...relatedIds].filter(Boolean))];
  await db.query(
    `INSERT INTO activity_log
       (actor_id, actor_email, actor_role, action, entity, entity_id, summary, changes, related_ids)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      actor?.id ?? null,
      actor?.email ?? email,
      actor?.role ?? role,
      action,
      entity,
      entityId,
      summary,
      changes ? JSON.stringify(changes) : null,
      related
    ]
  );
};

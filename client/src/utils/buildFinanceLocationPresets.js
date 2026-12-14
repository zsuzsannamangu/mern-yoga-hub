import { normalizeFinanceLocation } from './normalizeFinanceLocation';

/**
 * Merge static location presets with unique locations from finance history so
 * "Other (new location)" entries reappear in the Add Entry dropdown next time.
 *
 * @param {Array<{ id: string, label: string, location: string }>} staticPresets
 * @param {Array<object>} entries - finance rows
 * @returns {Array<{ id: string, label: string, location: string }>}
 */
export function buildFinanceLocationPresets(staticPresets, entries) {
    const presets = Array.isArray(staticPresets) ? staticPresets : [];
    const withoutOther = presets.filter((p) => p && p.id !== 'other');
    const other = presets.find((p) => p && p.id === 'other') || {
        id: 'other',
        label: 'Other (new location)',
        location: '',
    };

    const knownCanonical = new Set(
        withoutOther
            .map((p) => normalizeFinanceLocation(p.location || p.label || ''))
            .filter(Boolean)
            .map((s) => s.toLowerCase())
    );

    const customByKey = new Map();
    for (const entry of entries || []) {
        if (!entry || !entry.location) continue;
        const canonical = normalizeFinanceLocation(entry.location);
        if (!canonical) continue;
        const key = canonical.toLowerCase();
        if (knownCanonical.has(key) || key === 'online' || key === 'website') continue;
        if (!customByKey.has(key)) {
            customByKey.set(key, {
                id: `custom:${canonical}`,
                label: canonical,
                location: canonical,
            });
        }
    }

    const customs = Array.from(customByKey.values()).sort((a, b) =>
        a.label.localeCompare(b.label, undefined, { sensitivity: 'base' })
    );

    return [...withoutOther, ...customs, other];
}

export function isCustomLocationPresetId(presetId) {
    return typeof presetId === 'string' && presetId.startsWith('custom:');
}

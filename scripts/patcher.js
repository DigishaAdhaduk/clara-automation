
function applyPatch(v1, onboarding) {
  const updated = JSON.parse(JSON.stringify(v1));
  const changedFields = [];

  for (const key in onboarding) {
    const newValue = onboarding[key];
    const oldValue = v1[key];

    const isNull = newValue === null;

    const isEmptyArray =
      Array.isArray(newValue) && newValue.length === 0;

    const isEmptyObject =
      typeof newValue === "object" &&
      !Array.isArray(newValue) &&
      newValue !== null &&
      Object.keys(newValue).length === 0;

    // Only update meaningful values
    if (!isNull && !isEmptyArray && !isEmptyObject) {
      if (JSON.stringify(newValue) !== JSON.stringify(oldValue)) {
        updated[key] = newValue;
        changedFields.push(key);
      }
    }
  }

  // Metadata updates
  updated.notes = "Updated from onboarding transcript";
  updated.version = "v2";
  updated.updated_at = new Date().toISOString();

  // Remove generated_at in v2
  delete updated.generated_at;

  return { updated, changedFields };
}

module.exports = { applyPatch };

function generateChangelog(before, after, changedFields) {
  const changes = [];

  changedFields.forEach((field) => {
    changes.push({
      field,
      before: before[field] ?? null,
      after: after[field] ?? null,
      changed_at: new Date().toISOString()
    });
  });

  return {
    total_changes: changes.length,
    changes
  };
}

module.exports = { generateChangelog };
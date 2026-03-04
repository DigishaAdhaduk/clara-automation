

function createEmptyMemo(accountId, stage) {
  return {
    account_id: accountId,
    company_name: null,
    business_hours: {
      days: [],
      start: null,
      end: null,
      timezone: null
    },
    office_address: null,
    services_supported: [],
    emergency_definition: [],
    emergency_routing_rules: {},
    non_emergency_routing_rules: {},
    call_transfer_rules: {},
    integration_constraints: [],
    after_hours_flow_summary: null,
    office_hours_flow_summary: null,
    questions_or_unknowns: [],
    notes: `Generated from ${stage} transcript`
  };
}

function ensureDir(fs, dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

module.exports = { createEmptyMemo, ensureDir };
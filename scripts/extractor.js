

function extractAccountMemo(text) {
  const memo = {
    account_id: "bens-electric",
    company_name: null,
    business_hours: {
      days: [],
      start: null,
      end: null,
      timezone: "America/Chicago"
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
    notes: "Generated from onboarding transcript",
    version: "v1",
    generated_at: new Date().toISOString()
  };

  // -----------------------------
  // Extract Company Name (Cleaner)
  // -----------------------------
  const companyMatch = text.match(/from ([A-Z][A-Za-z '&]+)/);
  if (companyMatch) {
    memo.company_name = companyMatch[1].trim();
  }

  // -----------------------------
  // Extract Business Hours
  // -----------------------------
  const hoursMatch = text.match(/(\d{1,2}\s?(am|pm))\s?(to|-)\s?(\d{1,2}\s?(am|pm))/i);
  if (hoursMatch) {
    memo.business_hours.start = hoursMatch[1];
    memo.business_hours.end = hoursMatch[4];
  }

  // -----------------------------
  // Extract Emergency Keywords
  // -----------------------------
  if (text.toLowerCase().includes("sprinkler")) {
    memo.emergency_definition.push("Sprinkler issue");
  }

  if (text.toLowerCase().includes("fire alarm")) {
    memo.emergency_definition.push("Fire alarm triggered");
  }

  // -----------------------------
  // Extract Integration Constraints
  // -----------------------------
  if (text.includes("Never create sprinkler jobs")) {
    memo.integration_constraints.push(
      "Never create sprinkler jobs in ServiceTrade"
    );
  }

  // -----------------------------
  // Validation Flags (Clean)
  // -----------------------------
  if (!memo.company_name) {
    memo.questions_or_unknowns.push("company_name_missing");
  }

  if (
    !memo.business_hours.start ||
    !memo.business_hours.end
  ) {
    memo.questions_or_unknowns.push("business_hours_incomplete");
  }

  if (memo.emergency_definition.length === 0) {
    memo.questions_or_unknowns.push("emergency_definition_missing");
  }

  return memo;
}

module.exports = { extractAccountMemo };
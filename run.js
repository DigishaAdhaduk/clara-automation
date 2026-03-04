
const fs = require("fs");
const path = require("path");

const { extractAccountMemo } = require("./scripts/extractor");
const { applyPatch } = require("./scripts/patcher");
const { generateChangelog } = require("./scripts/diff");

const INPUT_DEMO = path.join(__dirname, "inputs/demo");
const INPUT_ONBOARDING = path.join(__dirname, "inputs/onboarding");
const OUTPUT_DIR = path.join(__dirname, "outputs/accounts");
const LOG_DIR = path.join(__dirname, "logs");

// Ensure directories exist
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

function processDemo(file) {
  const filePath = path.join(INPUT_DEMO, file);
  const text = fs.readFileSync(filePath, "utf-8");

  const memo = extractAccountMemo(text);

  const accountDir = path.join(OUTPUT_DIR, memo.account_id);
  if (!fs.existsSync(accountDir)) {
    fs.mkdirSync(accountDir, { recursive: true });
  }

  const v1Path = path.join(accountDir, "account_v1.json");

  fs.writeFileSync(v1Path, JSON.stringify(memo, null, 2));

  console.log(`Generated v1 for ${memo.account_id}`);
}

function processOnboarding(file) {
  const filePath = path.join(INPUT_ONBOARDING, file);
  const text = fs.readFileSync(filePath, "utf-8");

  const onboardingMemo = extractAccountMemo(text);

  const accountDir = path.join(OUTPUT_DIR, onboardingMemo.account_id);
  const v1Path = path.join(accountDir, "account_v1.json");

  if (!fs.existsSync(v1Path)) {
    console.log("No v1 found. Skipping onboarding.");
    return;
  }

  const v1 = JSON.parse(fs.readFileSync(v1Path, "utf-8"));

  const { updated, changedFields } = applyPatch(v1, onboardingMemo);

  const v2Path = path.join(accountDir, "account_v2.json");
  fs.writeFileSync(v2Path, JSON.stringify(updated, null, 2));

  console.log(`Generated v2 for ${onboardingMemo.account_id}`);

  const changelog = generateChangelog(v1, updated, changedFields);

  const changelogPath = path.join(accountDir, "changelog.json");
  fs.writeFileSync(changelogPath, JSON.stringify(changelog, null, 2));

  console.log(`Changelog created for ${onboardingMemo.account_id}`);
}

function run() {
  // Process demo transcripts → generate v1
  if (fs.existsSync(INPUT_DEMO)) {
    const demoFiles = fs.readdirSync(INPUT_DEMO);
    demoFiles.forEach((file) => {
      processDemo(file);
    });
  }

  // Process onboarding transcripts → generate v2
  if (fs.existsSync(INPUT_ONBOARDING)) {
    const onboardingFiles = fs.readdirSync(INPUT_ONBOARDING);
    onboardingFiles.forEach((file) => {
      processOnboarding(file);
    });
  }

  console.log("Pipeline complete.");
}

run();
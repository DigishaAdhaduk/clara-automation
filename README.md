# Clara Automation Pipeline

## Overview
This project automates the creation and versioning of Clara AI answering agents for service businesses like electrical, sprinkler, and fire protection companies. It converts demo and onboarding transcripts into Account Memo JSON (v1 & v2), Retell Agent Spec JSON (v1 & v2), and Changelog JSON for version updates. The system is zero-cost, fully reproducible, and handles missing or incomplete data safely.

## Architecture
The repository structure is as follows:

clara-automation/
├── inputs/
│   ├── demo/            # Demo call transcript files (.txt)
│   └── onboarding/      # Onboarding call transcript files (.txt)
├── scripts/
│   ├── extractor.js     # Extracts structured account data from transcripts
│   ├── patcher.js       # Updates v1 → v2 JSON safely
│   └── diff.js          # Generates changelog JSON
├── outputs/
│   └── accounts/
│       └── <account_id>/
│           ├── account_v1.json
│           ├── account_v2.json
│           └── changelog.json
├── logs/                # Optional logs
└── run.js               # Orchestrates entire pipeline

## Data Flow
1. Demo Transcripts → v1 Account Memo: Extracts structured account information using extractor functions, creating account_v1.json with business hours, emergency definitions, routing rules, etc.
2. Onboarding Transcripts → v2 Account Memo: Updates existing v1 using patcher functions, creating account_v2.json with merged fields and generating changelog.json with all differences.
3. Retell Agent Spec (optional): Converts account memo into AI voice agent spec JSON (v1 & v2) ready to import into Retell platform.

## Setup Instructions (Mac / Node.js)
1. Clone the repository:
git clone <repo_url>
cd clara-automation

2. Install dependencies:
npm install

3. Add input files:
Place your transcripts in:
inputs/demo/
inputs/onboarding/
Files should be plain .txt transcripts.

4. Run the pipeline:
npm start

5. Check outputs:
outputs/accounts/<account_id>/
  account_v1.json
  account_v2.json
  changelog.json

## Example Output Snippet
```json
{
  "account_id": "bens-electric",
  "company_name": "Ben's Electric",
  "business_hours": {
    "start": "8am",
    "end": "5pm",
    "timezone": "America/Chicago"
  },
  "version": "v1"
}

## Notes
- Fields missing in transcripts are flagged in questions_or_unknowns.
- Pipeline is idempotent — running multiple times does not break existing outputs.
- v1 → v2 preserves all valid fields; only updated fields are merged.
- Works fully offline using free-tier Node.js tools.

## Demo Video:
Link : https://drive.google.com/file/d/11ZWbdWRK-5uNgJmAMyVdBkP1-BnVhG5p/view?usp=sharing

# Author : Digisha Adhaduk 
# 🤖 Clara Automation Pipeline

## 📌 Overview

The **Clara Automation Pipeline** automates the creation and versioning of **Clara AI answering agents** for service businesses such as electrical, sprinkler, and fire protection companies.

It converts **demo and onboarding call transcripts** into structured JSON files used to configure AI voice agents.

The pipeline generates:

* 📄 **Account Memo JSON (v1 & v2)**
* 🤖 **Retell Agent Spec JSON (v1 & v2)**
* 🔄 **Changelog JSON** to track version updates

### ✨ Key Features

* 💰 **Zero cost pipeline**
* 🔁 **Fully reproducible**
* 🛡️ Handles **missing or incomplete data safely**
* 💻 Runs **fully offline using Node.js**
* ⚡ Fast automated JSON generation

---

# 🏗️ Architecture

Repository structure:

```
clara-automation/
│
├── inputs/
│   ├── demo/                 # Demo call transcript files (.txt)
│   └── onboarding/           # Onboarding call transcript files (.txt)
│
├── scripts/
│   ├── extractor.js          # Extracts structured account data from transcripts
│   ├── patcher.js            # Updates v1 → v2 JSON safely
│   └── diff.js               # Generates changelog JSON
│
├── outputs/
│   └── accounts/
│       └── <account_id>/
│           ├── account_v1.json
│           ├── account_v2.json
│           └── changelog.json
│
├── logs/                     # Optional logs
│
└── run.js                    # Orchestrates entire pipeline
```

---

# 🔄 Data Flow

### 1️⃣ Demo Transcripts → Account Memo (v1)

The system extracts structured business information from **demo call transcripts** using extractor functions.

Generated file:

```
account_v1.json
```

Includes:

* 🕒 Business hours
* 🚨 Emergency definitions
* ☎️ Call routing rules
* 🧾 Service information

---

### 2️⃣ Onboarding Transcripts → Account Memo (v2)

The onboarding transcript updates the existing account memo.

The **patcher module** safely merges updates from v1 and produces:

```
account_v2.json
```

It also generates a complete **changelog file**.

---

### 3️⃣ Retell Agent Spec (Optional)

The account memo can be converted into an **AI voice agent specification JSON** compatible with the **Retell AI platform**.

This allows direct import of the agent configuration.

---

# ⚙️ Setup Instructions (Mac / Node.js)

### 1️⃣ Clone the Repository

```bash
git clone <https://github.com/DigishaAdhaduk/clara-automation >
cd clara-automation
``

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Add Input Files

Place transcript files inside the following folders:

```
inputs/demo/
inputs/onboarding/
```

📌 Requirements:

* Files must be **plain `.txt` transcripts**

---

### 4️⃣ Run the Pipeline

```bash
npm start
```

---

### 5️⃣ Check Generated Outputs

Outputs will be available in:

```
outputs/accounts/<account_id>/
```

Generated files:

```
account_v1.json
account_v2.json
changelog.json
```

---

# 📦 Example Output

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
```

---

# 📝 Notes

* ❓ Missing fields in transcripts are flagged under `questions_or_unknowns`
* 🔁 Pipeline is **idempotent** — running multiple times does not break existing outputs
* 🔧 **v1 → v2 preserves all valid fields**
* 🔀 Only updated fields are merged
* 💻 Works fully **offline using free-tier Node.js tools**

---

# 🎥 Demo Video

🔗 https://drive.google.com/file/d/11ZWbdWRK-5uNgJmAMyVdBkP1-BnVhG5p/view?usp=sharing

---

# 👩‍💻 Author

**Digisha Adhaduk**

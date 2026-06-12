# AI-Powered Patient Intake - How It Works

## Overview
MantraAssist's patient intake system uses advanced AI to automatically extract patient information from uploaded documents, significantly reducing manual data entry and improving accuracy.

## New Patient Intake Workflow

### Step 0: Document Upload & AI Extraction

#### 1. **Document Upload**
When a new patient arrives, staff or the patient can upload various documents:
- **Insurance Card** (front & back) - Extracts insurance provider, policy numbers, group numbers
- **ID Card** (driver's license/state ID) - Extracts name, date of birth, address
- **Medical Records** (from previous providers) - Extracts medical history, medications, allergies, surgeries
- **Referral Letter** (from referring physician) - Extracts conditions, treatment history, referring provider info

#### 2. **Multi-Stage AI Processing**
Once documents are uploaded, the system processes them through multiple AI stages:

**Stage 1: Document Upload (0-20%)**
- Secure upload to HIPAA-compliant cloud storage
- Document classification (insurance card vs. medical record vs. ID)
- Image preprocessing and enhancement

**Stage 2: OCR - Optical Character Recognition (20-40%)**
- Advanced OCR extracts all text from documents
- Handles handwritten notes, printed text, and forms
- Supports multiple languages
- Processes low-quality images and scans

**Stage 3: Entity Extraction (40-70%)**
- AI models identify and extract specific medical entities:
  - Patient demographics (name, DOB, address, phone)
  - Medical conditions and diagnoses
  - Medications with dosages and frequency
  - Allergies with severity levels
  - Insurance information
  - Emergency contacts
  - Previous procedures and surgeries

**Stage 4: Field Mapping (70-85%)**
- Extracted entities are mapped to specific form fields
- Standardizes format (e.g., phone numbers, dates, addresses)
- Resolves conflicts when same data appears in multiple documents
- Prioritizes data from official documents (ID card over handwritten forms)

**Stage 5: Validation (85-100%)**
- Cross-references data across multiple documents for consistency
- Validates data formats (proper phone numbers, valid dates, etc.)
- Checks medication names against drug databases
- Identifies potential issues or conflicts
- Assigns confidence scores to each extracted field

#### 3. **Review & Verification Interface**
After extraction completes, staff reviews the AI-extracted data:

**Field Display:**
- Each extracted field shows:
  - Field name and value
  - Source document (which document it came from)
  - Confidence score (0-100%)
  - Visual indicators (green = high confidence 95%+, yellow = medium 85-94%, orange = low <85%)

**Confidence Indicators:**
- **95-100%**: High confidence - typically from printed text on official documents
- **85-94%**: Medium confidence - may need quick review
- **Below 85%**: Low confidence - flagged for careful manual review

**Verification Actions:**
- Staff can verify each field by clicking "Verify"
- Edit any field directly if AI made an error
- Low-confidence fields are automatically flagged for review

#### 4. **Apply & Continue**
Once all critical fields are verified, staff clicks "Apply & Continue" to:
- Populate the intake form with verified data
- Move to remaining steps (emergency contact, any missing fields)
- Data is saved to the patient record in the connected EHR system

### Steps 1-4: Complete Remaining Information
- **Step 1: Personal Information** - Review/complete demographic data
- **Step 2: Emergency Contact** - Add emergency contact info
- **Step 3: Medical History** - Review/complete medical history
- **Step 4: Insurance** - Verify insurance information

## Key Features

### Intelligent Data Extraction
- **Context-Aware**: AI understands medical terminology and healthcare document structure
- **Multi-Document Reconciliation**: When same data appears in multiple documents, uses the most reliable source
- **Format Standardization**: Automatically formats phone numbers, addresses, dates consistently

### Quality Assurance
- **Confidence Scoring**: Every field gets a confidence score
- **Source Tracking**: Shows which document each piece of data came from
- **Manual Override**: Staff can always edit or correct AI suggestions
- **Audit Trail**: Tracks what was AI-extracted vs. manually entered

### Time Savings
- **Traditional Manual Entry**: 15-20 minutes per new patient
- **With AI Extraction**: 3-5 minutes (mostly verification)
- **Accuracy Improvement**: 95%+ accuracy vs. 85-90% with manual entry

## Data Sources & What Gets Extracted

### Insurance Card
- Insurance Provider Name
- Policy Number
- Group Number
- Member ID
- Patient Name (for verification)
- Plan Type
- Effective Date

### ID Card (Driver's License/State ID)
- Full Legal Name
- Date of Birth
- Address
- Photo (stored for identity verification)

### Medical Records
- Chronic Conditions (diabetes, hypertension, etc.)
- Current Medications (name, dosage, frequency)
- Allergies (including severity/reaction type)
- Previous Surgeries (with dates)
- Immunization History
- Lab Results
- Previous Diagnoses

### Referral Letter
- Referring Physician
- Reason for Referral
- Current Treatment Plan
- Relevant Medical History
- Recommended Specialists

## Privacy & Security

### HIPAA Compliance
- All documents encrypted in transit and at rest
- AI processing happens in HIPAA-compliant cloud environment
- Access logs maintained for all document viewing
- Automatic PHI redaction where needed

### Data Retention
- Documents stored securely in patient record
- Can be referenced for future appointments
- Retention follows healthcare regulations

## Benefits for Different Users

### For Front Desk Staff
- Reduces data entry time by 70%+
- Fewer typos and data entry errors
- Can focus on patient interaction instead of paperwork
- Less training needed for new staff

### For Clinical Staff
- More complete patient histories from day one
- Better medication reconciliation
- Fewer callbacks for missing information
- Improved patient safety with accurate allergy data

### For Patients
- Faster check-in process
- Less repetitive form filling
- Fewer errors in their records
- Better first visit experience

### For Practice Management
- Higher patient throughput
- Lower administrative costs
- Better EHR data quality
- Improved compliance and documentation

## Fallback & Edge Cases

### Manual Entry Option
- Always available as alternative to AI extraction
- For patients without documents
- For very old/damaged documents
- When patient prefers not to upload documents

### Partial Extraction
- If only some fields can be extracted, staff completes the rest
- System highlights which fields need manual entry
- Can re-upload documents for re-processing

### Multi-Language Support
- OCR supports 50+ languages
- Translates to English for US healthcare workflows
- Preserves original text for reference

## Future Enhancements

### Coming Soon
- Voice dictation for patient self-service kiosks
- Mobile app for patients to upload documents before arrival
- Integration with pharmacy systems for medication verification
- Real-time insurance eligibility verification
- AI-suggested appointment types based on referral letters

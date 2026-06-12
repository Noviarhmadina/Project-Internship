import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { 
  ClipboardList, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Heart,
  Pill,
  Activity,
  Shield,
  CheckCircle2,
  Sparkles,
  FileText,
  Upload,
  Camera,
  Scan,
  Brain,
  AlertCircle,
  Check,
  Eye,
  Edit3
} from 'lucide-react';

interface PatientIntakeModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

type ExtractionStage = 'idle' | 'uploading' | 'ocr' | 'extracting' | 'mapping' | 'validating' | 'complete';
type DocumentType = 'insurance' | 'medical_record' | 'referral' | 'id_card';

interface UploadedDocument {
  id: string;
  name: string;
  type: DocumentType;
  size: string;
  uploadedAt: Date;
}

interface ExtractedField {
  field: string;
  value: string;
  source: string;
  confidence: number;
  verified: boolean;
}

export function PatientIntakeModal({ open, onClose, onSubmit }: PatientIntakeModalProps) {
  const [step, setStep] = useState(0); // Start at 0 for document upload
  const [extractionStage, setExtractionStage] = useState<ExtractionStage>('idle');
  const [extractionProgress, setExtractionProgress] = useState(0);
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedDocument[]>([]);
  const [extractedFields, setExtractedFields] = useState<ExtractedField[]>([]);
  const [showExtractedData, setShowExtractedData] = useState(false);
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    
    // Emergency Contact
    emergencyName: '',
    emergencyPhone: '',
    emergencyRelation: '',
    
    // Medical History
    conditions: '',
    medications: '',
    allergies: '',
    surgeries: '',
    
    // Insurance
    insuranceProvider: '',
    policyNumber: '',
    groupNumber: '',
  });

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleFileUpload = (type: DocumentType) => {
    // Simulate file upload
    const mockDoc: UploadedDocument = {
      id: Math.random().toString(36).substr(2, 9),
      name: type === 'insurance' ? 'Insurance_Card.jpg' : 
            type === 'medical_record' ? 'Medical_Records.pdf' : 
            type === 'referral' ? 'Referral_Letter.pdf' : 'ID_Card.jpg',
      type,
      size: '2.3 MB',
      uploadedAt: new Date(),
    };
    setUploadedDocuments([...uploadedDocuments, mockDoc]);
  };

  const handleAIExtraction = () => {
    if (uploadedDocuments.length === 0) {
      return;
    }

    setExtractionStage('uploading');
    setExtractionProgress(0);

    // Simulate multi-stage AI processing
    const stages: ExtractionStage[] = ['uploading', 'ocr', 'extracting', 'mapping', 'validating', 'complete'];
    let currentStageIndex = 0;

    const interval = setInterval(() => {
      currentStageIndex++;
      if (currentStageIndex < stages.length) {
        setExtractionStage(stages[currentStageIndex]);
        setExtractionProgress((currentStageIndex / stages.length) * 100);
      } else {
        clearInterval(interval);
        // Populate extracted fields
        const fields: ExtractedField[] = [
          { field: 'firstName', value: 'Sarah', source: 'ID Card', confidence: 98, verified: false },
          { field: 'lastName', value: 'Johnson', source: 'ID Card', confidence: 97, verified: false },
          { field: 'dateOfBirth', value: '1985-03-15', source: 'ID Card', confidence: 99, verified: false },
          { field: 'phone', value: '+1 (555) 234-5678', source: 'Insurance Card', confidence: 95, verified: false },
          { field: 'address', value: '456 Oak Avenue, San Francisco, CA 94102', source: 'ID Card', confidence: 92, verified: false },
          { field: 'insuranceProvider', value: 'Blue Cross Blue Shield', source: 'Insurance Card', confidence: 99, verified: false },
          { field: 'policyNumber', value: 'BCBS-987654321', source: 'Insurance Card', confidence: 96, verified: false },
          { field: 'groupNumber', value: 'GRP-12345', source: 'Insurance Card', confidence: 94, verified: false },
          { field: 'conditions', value: 'Type 2 Diabetes, Hypertension, Hypothyroidism', source: 'Medical Records', confidence: 89, verified: false },
          { field: 'medications', value: 'Metformin 500mg (2x daily), Lisinopril 10mg (1x daily), Levothyroxine 50mcg (1x daily)', source: 'Medical Records', confidence: 91, verified: false },
          { field: 'allergies', value: 'Penicillin (Anaphylaxis), Sulfa drugs (Rash)', source: 'Medical Records', confidence: 97, verified: false },
          { field: 'surgeries', value: 'Appendectomy (2015), Cholecystectomy (2018)', source: 'Medical Records', confidence: 88, verified: false },
        ];
        setExtractedFields(fields);
        setShowExtractedData(true);
      }
    }, 800);
  };

  const handleApplyExtractedData = () => {
    // Apply all extracted fields to form data
    const newFormData = { ...formData };
    extractedFields.forEach(field => {
      if (field.field in newFormData) {
        (newFormData as any)[field.field] = field.value;
      }
    });
    setFormData(newFormData);
    setShowExtractedData(false);
    setStep(1); // Move to personal info step
  };

  const handleVerifyField = (fieldName: string) => {
    setExtractedFields(extractedFields.map(f => 
      f.field === fieldName ? { ...f, verified: true } : f
    ));
  };

  const handleEditExtractedField = (fieldName: string, newValue: string) => {
    setExtractedFields(extractedFields.map(f => 
      f.field === fieldName ? { ...f, value: newValue, verified: true } : f
    ));
  };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
    // Reset
    setStep(0);
    setExtractionStage('idle');
    setExtractionProgress(0);
    setUploadedDocuments([]);
    setExtractedFields([]);
    setShowExtractedData(false);
    setFormData({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      phone: '',
      email: '',
      address: '',
      emergencyName: '',
      emergencyPhone: '',
      emergencyRelation: '',
      conditions: '',
      medications: '',
      allergies: '',
      surgeries: '',
      insuranceProvider: '',
      policyNumber: '',
      groupNumber: '',
    });
  };

  const getStageDescription = (stage: ExtractionStage) => {
    switch (stage) {
      case 'uploading': return 'Uploading documents to secure server...';
      case 'ocr': return 'Performing OCR on document images...';
      case 'extracting': return 'Extracting entities using AI models...';
      case 'mapping': return 'Mapping data to patient fields...';
      case 'validating': return 'Validating extracted information...';
      case 'complete': return 'Extraction complete! Review the data below.';
      default: return '';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-[#0078B7]" />
            Patient Intake Form
            <Badge className="ml-2 bg-[#00BFA6]/10 text-[#00BFA6] border-0">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Assisted
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Collect comprehensive patient information with AI-powered medical history extraction
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-6">
          {[
            { num: 0, label: 'Documents' },
            { num: 1, label: 'Personal' },
            { num: 2, label: 'Emergency' },
            { num: 3, label: 'Medical' },
            { num: 4, label: 'Insurance' },
          ].map((s, idx) => (
            <div key={s.num} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                    s.num === step
                      ? 'bg-[#0078B7] text-white'
                      : s.num < step
                      ? 'bg-[#00BFA6] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {s.num < step ? <CheckCircle2 className="w-4 h-4" /> : s.num === 0 ? <Upload className="w-4 h-4" /> : s.num}
                </div>
                <p className="text-xs mt-1 text-gray-600">{s.label}</p>
              </div>
              {idx < 4 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    s.num < step ? 'bg-[#00BFA6]' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 0: Document Upload & AI Extraction */}
        {step === 0 && !showExtractedData && (
          <div className="space-y-4">
            {/* Info Panel */}
            {showInfoPanel && (
              <div className="p-4 bg-gradient-to-r from-[#0078B7]/10 to-[#00BFA6]/10 border border-[#0078B7]/20 rounded-lg">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      <Sparkles className="w-5 h-5 text-[#0078B7]" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm">How AI Extraction Works</p>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Upload insurance cards, ID, and medical records. Our AI will automatically extract patient information, 
                        medical history, medications, and insurance details - saving you 70% of data entry time.
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs">
                        <div className="flex items-center gap-1 text-[#00BFA6]">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>95%+ Accuracy</span>
                        </div>
                        <div className="flex items-center gap-1 text-[#00BFA6]">
                          <Shield className="w-3 h-3" />
                          <span>HIPAA Compliant</span>
                        </div>
                        <div className="flex items-center gap-1 text-[#00BFA6]">
                          <Brain className="w-3 h-3" />
                          <span>Smart Validation</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowInfoPanel(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </Button>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 p-3 bg-[#F7F9FC] rounded-lg">
              <Upload className="w-5 h-5 text-[#0078B7]" />
              <div>
                <p className="text-sm">Upload Patient Documents</p>
                <p className="text-xs text-gray-600">AI will automatically extract information from uploaded documents</p>
              </div>
            </div>

            {/* Document Upload Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-auto flex flex-col items-center gap-2 p-4 border-2 border-dashed hover:border-[#0078B7] hover:bg-[#0078B7]/5"
                onClick={() => handleFileUpload('insurance')}
              >
                <Shield className="w-8 h-8 text-[#0078B7]" />
                <div className="text-center">
                  <p className="text-sm">Insurance Card</p>
                  <p className="text-xs text-gray-500">Front & back</p>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto flex flex-col items-center gap-2 p-4 border-2 border-dashed hover:border-[#0078B7] hover:bg-[#0078B7]/5"
                onClick={() => handleFileUpload('id_card')}
              >
                <Camera className="w-8 h-8 text-[#0078B7]" />
                <div className="text-center">
                  <p className="text-sm">ID Card</p>
                  <p className="text-xs text-gray-500">Driver's license or ID</p>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto flex flex-col items-center gap-2 p-4 border-2 border-dashed hover:border-[#0078B7] hover:bg-[#0078B7]/5"
                onClick={() => handleFileUpload('medical_record')}
              >
                <FileText className="w-8 h-8 text-[#0078B7]" />
                <div className="text-center">
                  <p className="text-sm">Medical Records</p>
                  <p className="text-xs text-gray-500">Previous records</p>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto flex flex-col items-center gap-2 p-4 border-2 border-dashed hover:border-[#0078B7] hover:bg-[#0078B7]/5"
                onClick={() => handleFileUpload('referral')}
              >
                <Heart className="w-8 h-8 text-[#0078B7]" />
                <div className="text-center">
                  <p className="text-sm">Referral Letter</p>
                  <p className="text-xs text-gray-500">From physician</p>
                </div>
              </Button>
            </div>

            {/* Uploaded Documents List */}
            {uploadedDocuments.length > 0 && (
              <div className="space-y-2">
                <Label>Uploaded Documents ({uploadedDocuments.length})</Label>
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {uploadedDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-[#00BFA6]" />
                        <div>
                          <p className="text-sm">{doc.name}</p>
                          <p className="text-xs text-gray-500">{doc.size}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-[#00BFA6]/10 text-[#00BFA6] border-0">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Uploaded
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI Extraction Progress */}
            {extractionStage !== 'idle' && extractionStage !== 'complete' && (
              <div className="space-y-3 p-4 bg-[#0078B7]/5 border border-[#0078B7]/20 rounded-lg">
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-[#0078B7] animate-pulse" />
                  <p className="text-sm">AI Processing Documents...</p>
                </div>
                <Progress value={extractionProgress} className="h-2" />
                <div className="flex items-center justify-between text-xs">
                  <p className="text-gray-600">{getStageDescription(extractionStage)}</p>
                  <p className="text-[#0078B7]">{Math.round(extractionProgress)}%</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Scan className={`w-4 h-4 ${extractionStage === 'ocr' ? 'text-[#0078B7]' : ''}`} />
                  <span>OCR</span>
                  <span>→</span>
                  <Brain className={`w-4 h-4 ${extractionStage === 'extracting' ? 'text-[#0078B7]' : ''}`} />
                  <span>Extract</span>
                  <span>→</span>
                  <Activity className={`w-4 h-4 ${extractionStage === 'mapping' ? 'text-[#0078B7]' : ''}`} />
                  <span>Map</span>
                  <span>→</span>
                  <CheckCircle2 className={`w-4 h-4 ${extractionStage === 'validating' ? 'text-[#0078B7]' : ''}`} />
                  <span>Validate</span>
                </div>
              </div>
            )}

            {/* Quick Helper */}
            {uploadedDocuments.length === 0 && extractionStage === 'idle' && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-800 mb-2">
                  <strong>Getting Started:</strong> Click any document type above to upload files. Then click "Extract with AI" to automatically extract patient information.
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-between gap-2 pt-4 border-t">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <div className="flex gap-2">
                {uploadedDocuments.length > 0 && extractionStage === 'idle' && (
                  <Button
                    className="bg-[#00BFA6] hover:bg-[#00a890]"
                    onClick={handleAIExtraction}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Extract with AI
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={handleNext}
                >
                  Manual Entry
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* AI Extracted Data Review */}
        {step === 0 && showExtractedData && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#00BFA6]" />
                <div>
                  <p className="text-sm text-[#00BFA6]">AI Extraction Complete</p>
                  <p className="text-xs text-gray-600">Review and verify the extracted information</p>
                </div>
              </div>
              <Badge className="bg-[#00BFA6] text-white border-0">
                {extractedFields.filter(f => f.verified).length}/{extractedFields.length} Verified
              </Badge>
            </div>

            {/* Extraction Statistics */}
            <div className="grid grid-cols-4 gap-2">
              <div className="p-2 bg-white border rounded text-center">
                <p className="text-lg text-[#0078B7]">{extractedFields.length}</p>
                <p className="text-xs text-gray-600">Fields Extracted</p>
              </div>
              <div className="p-2 bg-white border rounded text-center">
                <p className="text-lg text-[#00BFA6]">
                  {Math.round(extractedFields.reduce((acc, f) => acc + f.confidence, 0) / extractedFields.length)}%
                </p>
                <p className="text-xs text-gray-600">Avg Confidence</p>
              </div>
              <div className="p-2 bg-white border rounded text-center">
                <p className="text-lg text-[#00BFA6]">{extractedFields.filter(f => f.confidence >= 95).length}</p>
                <p className="text-xs text-gray-600">High Confidence</p>
              </div>
              <div className="p-2 bg-white border rounded text-center">
                <p className="text-lg text-orange-600">{extractedFields.filter(f => f.confidence < 85).length}</p>
                <p className="text-xs text-gray-600">Need Review</p>
              </div>
            </div>

            {/* Info Banner */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-4">
              <div className="flex items-start gap-2">
                <Edit3 className="w-4 h-4 text-blue-600 mt-0.5" />
                <div className="text-xs text-blue-800">
                  <p className="mb-1">
                    <strong>Review & Edit:</strong> You can edit any field by clicking in the text box. 
                    After editing or reviewing, click "Verify" to confirm the accuracy of each field.
                  </p>
                </div>
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto space-y-3 pr-2">
              {extractedFields.map((field) => (
                <div key={field.field} className="p-3 bg-white border rounded-lg hover:border-[#0078B7] transition-colors space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Label className="text-xs text-gray-500 capitalize">
                          {field.field.replace(/([A-Z])/g, ' $1').trim()}
                        </Label>
                        <Badge variant="outline" className="text-xs">
                          {field.source}
                        </Badge>
                        {field.verified && (
                          <Badge className="text-xs bg-[#00BFA6]/10 text-[#00BFA6] border-0">
                            <Check className="w-2.5 h-2.5 mr-0.5" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <div className="relative">
                        <Input
                          value={field.value}
                          onChange={(e) => handleEditExtractedField(field.field, e.target.value)}
                          className="text-sm pr-8"
                          placeholder="Click to edit..."
                        />
                        <Edit3 className="absolute right-2 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="text-right">
                        <p className={`text-xs ${
                          field.confidence >= 95 ? 'text-[#00BFA6]' : 
                          field.confidence >= 85 ? 'text-yellow-600' : 'text-orange-600'
                        }`}>
                          {field.confidence}%
                        </p>
                        <p className="text-xs text-gray-400">confidence</p>
                      </div>
                      <Button
                        size="sm"
                        variant={field.verified ? "default" : "outline"}
                        className={field.verified ? "bg-[#00BFA6] hover:bg-[#00a890]" : ""}
                        onClick={() => handleVerifyField(field.field)}
                      >
                        {field.verified ? (
                          <><Check className="w-3 h-3 mr-1" /> Verified</>
                        ) : (
                          <><Eye className="w-3 h-3 mr-1" /> Verify</>
                        )}
                      </Button>
                    </div>
                  </div>
                  {field.confidence < 85 && !field.verified && (
                    <div className="flex items-center gap-1 text-xs text-orange-600">
                      <AlertCircle className="w-3 h-3" />
                      <span>Low confidence - please review and edit if needed</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-between gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => {
                setShowExtractedData(false);
                setExtractionStage('idle');
                setExtractedFields([]);
              }}>
                <Edit3 className="w-4 h-4 mr-2" />
                Upload More
              </Button>
              <Button
                className="bg-[#0078B7] hover:bg-[#006399]"
                onClick={handleApplyExtractedData}
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Apply & Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 1: Personal Information */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-[#F7F9FC] rounded-lg">
              <User className="w-5 h-5 text-[#0078B7]" />
              <div>
                <p className="text-sm">Personal Information</p>
                <p className="text-xs text-gray-600">Basic patient details and contact information</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="John"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Doe"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <Input
                  id="gender"
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  placeholder="Male/Female/Other"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="patient@email.com"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="address">Home Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="123 Main St, City, State, ZIP"
                className="mt-1.5"
              />
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button
                className="bg-[#0078B7] hover:bg-[#006399]"
                onClick={handleNext}
                disabled={!formData.firstName || !formData.lastName || !formData.phone}
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Emergency Contact */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-[#F7F9FC] rounded-lg">
              <Phone className="w-5 h-5 text-[#0078B7]" />
              <div>
                <p className="text-sm">Emergency Contact</p>
                <p className="text-xs text-gray-600">Person to contact in case of emergency</p>
              </div>
            </div>

            <div>
              <Label htmlFor="emergencyName">Contact Name *</Label>
              <Input
                id="emergencyName"
                value={formData.emergencyName}
                onChange={(e) => setFormData({ ...formData, emergencyName: e.target.value })}
                placeholder="Jane Doe"
                className="mt-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="emergencyPhone">Contact Phone *</Label>
                <Input
                  id="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="emergencyRelation">Relationship</Label>
                <Input
                  id="emergencyRelation"
                  value={formData.emergencyRelation}
                  onChange={(e) => setFormData({ ...formData, emergencyRelation: e.target.value })}
                  placeholder="Spouse, Parent, etc."
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button
                className="bg-[#0078B7] hover:bg-[#006399]"
                onClick={handleNext}
                disabled={!formData.emergencyName || !formData.emergencyPhone}
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Medical History */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-[#F7F9FC] rounded-lg">
              <Heart className="w-5 h-5 text-[#0078B7]" />
              <div>
                <p className="text-sm">Medical History</p>
                <p className="text-xs text-gray-600">Previous conditions and medications</p>
              </div>
            </div>

            <div>
              <Label htmlFor="conditions">
                <Activity className="w-4 h-4 inline mr-1" />
                Existing Medical Conditions
              </Label>
              <Textarea
                id="conditions"
                value={formData.conditions}
                onChange={(e) => setFormData({ ...formData, conditions: e.target.value })}
                placeholder="List any chronic conditions, diagnoses..."
                className="mt-1.5 min-h-[80px]"
              />
            </div>

            <div>
              <Label htmlFor="medications">
                <Pill className="w-4 h-4 inline mr-1" />
                Current Medications
              </Label>
              <Textarea
                id="medications"
                value={formData.medications}
                onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
                placeholder="List all current medications with dosage..."
                className="mt-1.5 min-h-[80px]"
              />
            </div>

            <div>
              <Label htmlFor="allergies">
                <Shield className="w-4 h-4 inline mr-1" />
                Allergies
              </Label>
              <Input
                id="allergies"
                value={formData.allergies}
                onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                placeholder="Drug allergies, food allergies..."
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="surgeries">Previous Surgeries</Label>
              <Input
                id="surgeries"
                value={formData.surgeries}
                onChange={(e) => setFormData({ ...formData, surgeries: e.target.value })}
                placeholder="List previous surgeries with year..."
                className="mt-1.5"
              />
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button className="bg-[#0078B7] hover:bg-[#006399]" onClick={handleNext}>
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Insurance Information */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-[#F7F9FC] rounded-lg">
              <Shield className="w-5 h-5 text-[#0078B7]" />
              <div>
                <p className="text-sm">Insurance Information</p>
                <p className="text-xs text-gray-600">Health insurance details for billing</p>
              </div>
            </div>

            <div>
              <Label htmlFor="insuranceProvider">Insurance Provider *</Label>
              <Input
                id="insuranceProvider"
                value={formData.insuranceProvider}
                onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
                placeholder="Blue Cross, Aetna, UnitedHealth, etc."
                className="mt-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="policyNumber">Policy Number *</Label>
                <Input
                  id="policyNumber"
                  value={formData.policyNumber}
                  onChange={(e) => setFormData({ ...formData, policyNumber: e.target.value })}
                  placeholder="123456789"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="groupNumber">Group Number</Label>
                <Input
                  id="groupNumber"
                  value={formData.groupNumber}
                  onChange={(e) => setFormData({ ...formData, groupNumber: e.target.value })}
                  placeholder="ABC123"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="p-4 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00BFA6] mt-0.5" />
                <div>
                  <p className="text-sm text-[#00BFA6]">Ready to submit</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Patient intake form is complete and will be added to the EHR
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button
                className="bg-[#00BFA6] hover:bg-[#00a890]"
                onClick={handleSubmit}
                disabled={!formData.insuranceProvider || !formData.policyNumber}
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Submit Intake Form
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
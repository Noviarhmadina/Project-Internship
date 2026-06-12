import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { 
  Pill, 
  User,
  Building2,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Send
} from 'lucide-react';

interface NewPrescriptionModalProps {
  open: boolean;
  onClose: () => void;
  onPrescribe: (prescription: any) => void;
}

const commonMedications = [
  { name: 'Amoxicillin', dosage: '500mg', frequency: 'Three times daily' },
  { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily' },
  { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily' },
  { name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily' },
  { name: 'Levothyroxine', dosage: '50mcg', frequency: 'Once daily' },
];

export function NewPrescriptionModal({ open, onClose, onPrescribe }: NewPrescriptionModalProps) {
  const [step, setStep] = useState(1);
  const [aiChecking, setAiChecking] = useState(false);
  const [interactions, setInteractions] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    patientName: '',
    patientId: '',
    medication: '',
    dosage: '',
    frequency: '',
    quantity: '',
    refills: '',
    instructions: '',
    pharmacy: '',
    reason: '',
  });

  const handleNext = () => {
    if (step === 1) {
      // Run AI interaction check
      setAiChecking(true);
      setTimeout(() => {
        // Simulate AI check
        if (formData.medication.toLowerCase().includes('amoxicillin')) {
          setInteractions(['Patient has documented penicillin allergy - CONTRAINDICATED']);
        } else {
          setInteractions([]);
        }
        setAiChecking(false);
        setStep(2);
      }, 1500);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePrescribe = () => {
    const prescription = {
      id: Math.random().toString(36).substr(2, 9),
      patient: formData.patientName,
      patientId: formData.patientId,
      medication: formData.medication,
      dosage: formData.dosage,
      frequency: formData.frequency,
      quantity: parseInt(formData.quantity),
      refills: parseInt(formData.refills),
      prescriber: 'Dr. Sarah Johnson',
      pharmacy: formData.pharmacy,
      status: 'pending',
      issued: new Date().toISOString().split('T')[0],
      expires: null,
    };
    onPrescribe(prescription);
    onClose();
    // Reset
    setStep(1);
    setFormData({
      patientName: '',
      patientId: '',
      medication: '',
      dosage: '',
      frequency: '',
      quantity: '',
      refills: '',
      instructions: '',
      pharmacy: '',
      reason: '',
    });
    setInteractions([]);
  };

  const selectMedication = (med: typeof commonMedications[0]) => {
    setFormData({
      ...formData,
      medication: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pill className="w-5 h-5 text-[#0078B7]" />
            New Prescription
            <Badge className="ml-2 bg-[#00BFA6]/10 text-[#00BFA6] border-0">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Safety Check
            </Badge>
          </DialogTitle>
          <DialogDescription>
            AI will check for drug interactions, allergies, and contraindications
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  s === step
                    ? 'bg-[#0078B7] text-white'
                    : s < step
                    ? 'bg-[#00BFA6] text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {s < step ? <CheckCircle2 className="w-4 h-4" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    s < step ? 'bg-[#00BFA6]' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Prescription Details */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  placeholder="John Doe"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="patientId">Patient ID</Label>
                <Input
                  id="patientId"
                  value={formData.patientId}
                  onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                  placeholder="PT-XXXX"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label>Common Medications (Quick Select)</Label>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                {commonMedications.map((med, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectMedication(med)}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      formData.medication === med.name
                        ? 'border-[#0078B7] bg-[#0078B7]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p className="text-sm">{med.name}</p>
                    <p className="text-xs text-gray-600">{med.dosage}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="medication">Medication Name *</Label>
                <Input
                  id="medication"
                  value={formData.medication}
                  onChange={(e) => setFormData({ ...formData, medication: e.target.value })}
                  placeholder="Enter medication name"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="dosage">Dosage *</Label>
                <Input
                  id="dosage"
                  value={formData.dosage}
                  onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                  placeholder="e.g., 500mg"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="frequency">Frequency *</Label>
              <Input
                id="frequency"
                value={formData.frequency}
                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                placeholder="e.g., Twice daily, Once at bedtime"
                className="mt-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quantity">Quantity *</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  placeholder="30"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="refills">Refills *</Label>
                <Input
                  id="refills"
                  type="number"
                  value={formData.refills}
                  onChange={(e) => setFormData({ ...formData, refills: e.target.value })}
                  placeholder="0-11"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="instructions">Special Instructions</Label>
              <Textarea
                id="instructions"
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                placeholder="Take with food, avoid alcohol, etc."
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="reason">Reason for Prescription</Label>
              <Input
                id="reason"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Diagnosis or condition"
                className="mt-1.5"
              />
            </div>

            {aiChecking && (
              <div className="p-4 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#00BFA6] animate-pulse" />
                  <div>
                    <p className="text-sm text-[#00BFA6]">
                      AI is checking for drug interactions and allergies...
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Analyzing patient history and current medications
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                className="bg-[#0078B7] hover:bg-[#006399]"
                onClick={handleNext}
                disabled={
                  !formData.patientName ||
                  !formData.medication ||
                  !formData.dosage ||
                  !formData.frequency ||
                  !formData.quantity ||
                  !formData.refills ||
                  aiChecking
                }
              >
                Next: Safety Check
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Safety Check */}
        {step === 2 && (
          <div className="space-y-4">
            {interactions.length > 0 ? (
              <div className="p-4 bg-[#EB5757]/5 border-2 border-[#EB5757]/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-[#EB5757] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-[#EB5757] mb-2">
                      <strong>Safety Alert Detected</strong>
                    </p>
                    {interactions.map((interaction, idx) => (
                      <div key={idx} className="p-2 bg-white rounded mb-2">
                        <p className="text-sm text-gray-900">{interaction}</p>
                      </div>
                    ))}
                    <p className="text-xs text-gray-600 mt-2">
                      Please review patient allergies and consider an alternative medication.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#00BFA6] mt-0.5" />
                  <div>
                    <p className="text-sm text-[#00BFA6] mb-1">
                      <strong>Safety Check Passed</strong>
                    </p>
                    <p className="text-xs text-gray-600">
                      No drug interactions or allergy conflicts detected
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="p-4 bg-[#F7F9FC] rounded-xl">
              <h4 className="text-sm mb-3">Prescription Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Medication:</span>
                  <span>{formData.medication} {formData.dosage}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frequency:</span>
                  <span>{formData.frequency}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Quantity:</span>
                  <span>{formData.quantity} pills</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Refills:</span>
                  <span>{formData.refills}</span>
                </div>
                {formData.instructions && (
                  <div className="pt-2 border-t border-gray-200">
                    <p className="text-xs text-gray-600 mb-1">Instructions:</p>
                    <p className="text-sm">{formData.instructions}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              {interactions.length === 0 && (
                <Button className="bg-[#0078B7] hover:bg-[#006399]" onClick={handleNext}>
                  Next: Select Pharmacy
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Pharmacy Selection */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="pharmacy">Select Pharmacy *</Label>
              <div className="space-y-2 mt-1.5">
                {['CVS Pharmacy #4521', 'Walgreens #8843', 'Rite Aid #3342'].map((pharmacy) => (
                  <button
                    key={pharmacy}
                    onClick={() => setFormData({ ...formData, pharmacy })}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.pharmacy === pharmacy
                        ? 'border-[#0078B7] bg-[#0078B7]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Building2 className="w-5 h-5 text-[#0078B7]" />
                        <p className="text-sm">{pharmacy}</p>
                      </div>
                      {formData.pharmacy === pharmacy && (
                        <CheckCircle2 className="w-5 h-5 text-[#0078B7]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00BFA6] mt-0.5" />
                <div>
                  <p className="text-sm text-[#00BFA6]">Ready to send prescription</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Prescription will be electronically sent to the selected pharmacy
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button
                className="bg-[#00BFA6] hover:bg-[#00a890]"
                onClick={handlePrescribe}
                disabled={!formData.pharmacy}
              >
                <Send className="w-4 h-4 mr-2" />
                Send Prescription
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

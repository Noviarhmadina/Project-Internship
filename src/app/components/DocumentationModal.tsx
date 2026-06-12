import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { 
  FileText, 
  User,
  Calendar,
  Mic,
  CheckCircle2,
  Sparkles,
  Upload
} from 'lucide-react';

interface DocumentationModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (note: any) => void;
}

const templates = [
  {
    name: 'SOAP Note',
    sections: [
      { label: 'Subjective', placeholder: 'Patient complaints, symptoms, history...' },
      { label: 'Objective', placeholder: 'Vital signs, examination findings...' },
      { label: 'Assessment', placeholder: 'Diagnosis, clinical impression...' },
      { label: 'Plan', placeholder: 'Treatment plan, prescriptions, follow-up...' },
    ],
  },
  {
    name: 'Progress Note',
    sections: [
      { label: 'Current Status', placeholder: 'Patient progress since last visit...' },
      { label: 'Changes', placeholder: 'Any changes in condition or treatment...' },
      { label: 'Next Steps', placeholder: 'Upcoming appointments, tests...' },
    ],
  },
  {
    name: 'Consultation Note',
    sections: [
      { label: 'Reason for Consultation', placeholder: 'Why patient was referred...' },
      { label: 'Findings', placeholder: 'Examination and test results...' },
      { label: 'Recommendations', placeholder: 'Suggested treatment or next steps...' },
    ],
  },
];

export function DocumentationModal({ open, onClose, onSave }: DocumentationModalProps) {
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [aiTranscribing, setAiTranscribing] = useState(false);
  const [recording, setRecording] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    patientId: '',
    visitDate: new Date().toISOString().split('T')[0],
    visitType: '',
    sections: {} as Record<string, string>,
  });

  const currentTemplate = templates[selectedTemplate];

  const handleAITranscribe = () => {
    setRecording(true);
    setAiTranscribing(true);
    setTimeout(() => {
      // Simulate AI transcription
      const mockTranscription = {
        'Subjective': 'Patient reports persistent headaches for the past week. Pain is described as throbbing, primarily in the frontal region. Onset gradual, no trauma. Associated with mild nausea. No visual disturbances.',
        'Objective': 'Vitals: BP 128/82, HR 76, Temp 98.6°F. Neurological exam normal. No focal deficits. Pupils equal and reactive.',
        'Assessment': 'Tension-type headache. No red flags for secondary causes.',
        'Plan': 'Trial of NSAIDs. Recommend stress management. Follow up in 2 weeks if symptoms persist. Patient education provided regarding warning signs.',
      };
      setFormData({
        ...formData,
        sections: mockTranscription,
      });
      setAiTranscribing(false);
      setRecording(false);
    }, 3000);
  };

  const handleSave = () => {
    const note = {
      id: 'NOTE-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      patient: formData.patientName,
      patientId: formData.patientId,
      date: formData.visitDate,
      type: currentTemplate.name,
      visitType: formData.visitType,
      content: formData.sections,
      provider: 'Dr. Sarah Johnson',
      timestamp: new Date().toISOString(),
    };
    onSave(note);
    onClose();
    // Reset
    setFormData({
      patientName: '',
      patientId: '',
      visitDate: new Date().toISOString().split('T')[0],
      visitType: '',
      sections: {},
    });
    setSelectedTemplate(0);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#0078B7]" />
            Clinical Documentation
            <Badge className="ml-2 bg-[#00BFA6]/10 text-[#00BFA6] border-0">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Scribe
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Document patient visits with AI-powered voice transcription and note structuring
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Patient Info */}
          <div className="grid grid-cols-3 gap-4">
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
            <div>
              <Label htmlFor="visitDate">Visit Date *</Label>
              <Input
                id="visitDate"
                type="date"
                value={formData.visitDate}
                onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                className="mt-1.5"
              />
            </div>
          </div>

          {/* Template Selection */}
          <div>
            <Label>Note Template</Label>
            <div className="grid grid-cols-3 gap-3 mt-1.5">
              {templates.map((template, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedTemplate(idx)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedTemplate === idx
                      ? 'border-[#0078B7] bg-[#0078B7]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <FileText
                    className={`w-5 h-5 mx-auto mb-1 ${
                      selectedTemplate === idx ? 'text-[#0078B7]' : 'text-gray-400'
                    }`}
                  />
                  <p className="text-xs">{template.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* AI Transcription */}
          <div className="p-4 bg-[#F7F9FC] rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Mic className="w-5 h-5 text-[#0078B7]" />
                <div>
                  <p className="text-sm">AI Voice Transcription</p>
                  <p className="text-xs text-gray-600">Speak naturally, AI will structure your note</p>
                </div>
              </div>
              <Button
                variant={recording ? 'default' : 'outline'}
                onClick={handleAITranscribe}
                disabled={aiTranscribing}
                className={recording ? 'bg-[#EB5757] hover:bg-[#d44545]' : ''}
              >
                {recording ? (
                  <>
                    <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                    Recording...
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 mr-2" />
                    Start Recording
                  </>
                )}
              </Button>
            </div>

            {aiTranscribing && (
              <div className="p-3 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#00BFA6] animate-pulse" />
                  <p className="text-sm text-[#00BFA6]">
                    AI is transcribing and structuring your note...
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Note Sections */}
          <div className="space-y-4">
            {currentTemplate.sections.map((section, idx) => (
              <div key={idx}>
                <Label htmlFor={`section-${idx}`}>{section.label}</Label>
                <Textarea
                  id={`section-${idx}`}
                  value={formData.sections[section.label] || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sections: {
                        ...formData.sections,
                        [section.label]: e.target.value,
                      },
                    })
                  }
                  placeholder={section.placeholder}
                  className="mt-1.5 min-h-[100px]"
                />
              </div>
            ))}
          </div>

          {/* Visit Type */}
          <div>
            <Label htmlFor="visitType">Visit Type</Label>
            <Input
              id="visitType"
              value={formData.visitType}
              onChange={(e) => setFormData({ ...formData, visitType: e.target.value })}
              placeholder="e.g., Annual Physical, Follow-up, New Patient"
              className="mt-1.5"
            />
          </div>

          {/* Success Message */}
          {Object.keys(formData.sections).length > 0 && (
            <div className="p-4 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00BFA6] mt-0.5" />
                <div>
                  <p className="text-sm text-[#00BFA6]">Note is ready to save</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Will be automatically added to patient's EHR
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline">
              <Upload className="w-4 h-4 mr-2" />
              Attach Files
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                className="bg-[#00BFA6] hover:bg-[#00a890]"
                onClick={handleSave}
                disabled={!formData.patientName || Object.keys(formData.sections).length === 0}
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Save Note
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

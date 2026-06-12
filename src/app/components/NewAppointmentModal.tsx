import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Calendar, Clock, User, MapPin, Video, Phone, Sparkles, CheckCircle2 } from 'lucide-react';

interface NewAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  onSchedule: (appointment: any) => void;
}

const aiSuggestions = [
  { time: '09:00 AM', date: 'Nov 15, 2024', provider: 'Dr. Sarah Johnson', confidence: 98 },
  { time: '02:00 PM', date: 'Nov 15, 2024', provider: 'Dr. Michael Chen', confidence: 95 },
  { time: '10:30 AM', date: 'Nov 16, 2024', provider: 'Dr. Sarah Johnson', confidence: 92 },
];

export function NewAppointmentModal({ open, onClose, onSchedule }: NewAppointmentModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    patientName: '',
    patientId: '',
    phone: '',
    email: '',
    reason: '',
    type: 'in-person',
    selectedSlot: null as any,
  });
  const [aiProcessing, setAiProcessing] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleNext = () => {
    if (step === 1) {
      setAiProcessing(true);
      setTimeout(() => {
        setAiProcessing(false);
        setShowSuggestions(true);
        setStep(2);
      }, 1500);
    } else if (step === 2 && formData.selectedSlot) {
      setStep(3);
    }
  };

  const handleSchedule = () => {
    const appointment = {
      id: Math.random().toString(36).substr(2, 9),
      patient: formData.patientName,
      patientId: formData.patientId,
      time: formData.selectedSlot.time,
      date: formData.selectedSlot.date,
      duration: '30 min',
      type: formData.type === 'in-person' ? 'In-Person' : formData.type === 'video' ? 'Video' : 'Phone',
      provider: formData.selectedSlot.provider,
      reason: formData.reason,
      status: 'confirmed',
    };
    onSchedule(appointment);
    onClose();
    // Reset
    setStep(1);
    setFormData({
      patientName: '',
      patientId: '',
      phone: '',
      email: '',
      reason: '',
      type: 'in-person',
      selectedSlot: null,
    });
    setShowSuggestions(false);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#0078B7]" />
            Schedule New Appointment
            <Badge className="ml-2 bg-[#00BFA6]/10 text-[#00BFA6] border-0">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered
            </Badge>
          </DialogTitle>
          <DialogDescription>
            AI will find the best available time slots based on provider availability and patient preferences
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

        {/* Step 1: Patient Info */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="patientName">Patient Name</Label>
                <Input
                  id="patientName"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  placeholder="John Doe"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="patientId">Patient ID (Optional)</Label>
                <Input
                  id="patientId"
                  value={formData.patientId}
                  onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                  placeholder="PT-XXXX"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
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
              <Label htmlFor="reason">Reason for Visit</Label>
              <Input
                id="reason"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="e.g., Annual checkup, Follow-up, etc."
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>Appointment Type</Label>
              <div className="grid grid-cols-3 gap-3 mt-1.5">
                {[
                  { value: 'in-person', label: 'In-Person', icon: MapPin },
                  { value: 'video', label: 'Video Call', icon: Video },
                  { value: 'phone', label: 'Phone Call', icon: Phone },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setFormData({ ...formData, type: type.value })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.type === type.value
                        ? 'border-[#0078B7] bg-[#0078B7]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <type.icon
                      className={`w-5 h-5 mx-auto mb-1 ${
                        formData.type === type.value ? 'text-[#0078B7]' : 'text-gray-400'
                      }`}
                    />
                    <p className="text-xs">{type.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {aiProcessing && (
              <div className="p-4 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#00BFA6] animate-pulse" />
                  <div>
                    <p className="text-sm text-[#00BFA6]">AI is finding the best time slots...</p>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Analyzing provider availability and patient preferences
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
                disabled={!formData.patientName || !formData.phone || !formData.reason || aiProcessing}
              >
                Next: AI Scheduling
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: AI Suggested Slots */}
        {step === 2 && (
          <div className="space-y-4">
            {showSuggestions && (
              <div className="p-3 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg mb-4">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#00BFA6] mt-0.5" />
                  <div>
                    <p className="text-sm text-[#00BFA6]">AI found the best available slots</p>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Based on provider availability, patient history, and clinic schedule
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {aiSuggestions.map((slot, idx) => (
                <button
                  key={idx}
                  onClick={() => setFormData({ ...formData, selectedSlot: slot })}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    formData.selectedSlot === slot
                      ? 'border-[#0078B7] bg-[#0078B7]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          formData.selectedSlot === slot
                            ? 'bg-[#0078B7] text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm">{slot.time}</p>
                          <span className="text-xs text-gray-500">•</span>
                          <p className="text-sm">{slot.date}</p>
                        </div>
                        <p className="text-xs text-gray-600">{slot.provider}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] text-xs border-0">
                            {slot.confidence}% Match
                          </Badge>
                        </div>
                      </div>
                    </div>
                    {formData.selectedSlot === slot && (
                      <CheckCircle2 className="w-5 h-5 text-[#0078B7]" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                className="bg-[#0078B7] hover:bg-[#006399]"
                onClick={handleNext}
                disabled={!formData.selectedSlot}
              >
                Next: Review
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Confirm */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="p-4 bg-[#F7F9FC] rounded-xl space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Patient</p>
                  <p className="text-sm">{formData.patientName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Contact</p>
                  <p className="text-sm">{formData.phone}</p>
                </div>
              </div>
              
              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500 mb-1">Appointment Details</p>
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-[#0078B7]" />
                  <p className="text-sm">{formData.selectedSlot?.date} at {formData.selectedSlot?.time}</p>
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-4 h-4 text-[#0078B7]" />
                  <p className="text-sm">{formData.selectedSlot?.provider}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0078B7]" />
                  <p className="text-sm">{formData.reason}</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00BFA6] mt-0.5" />
                <div>
                  <p className="text-sm text-[#00BFA6]">Ready to schedule</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Confirmation will be sent via SMS and email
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
                onClick={handleSchedule}
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Confirm Appointment
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

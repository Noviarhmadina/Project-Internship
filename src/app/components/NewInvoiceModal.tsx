import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { 
  DollarSign, 
  User,
  FileText,
  Calendar,
  CheckCircle2,
  Sparkles,
  Plus,
  Trash2
} from 'lucide-react';

interface NewInvoiceModalProps {
  open: boolean;
  onClose: () => void;
  onCreateInvoice: (invoice: any) => void;
}

const commonServices = [
  { name: 'Annual Physical Exam', code: 'CPT-99385', price: 450.00 },
  { name: 'Office Visit - Established', code: 'CPT-99213', price: 275.00 },
  { name: 'Lab Tests - Comprehensive', code: 'CPT-80053', price: 180.00 },
  { name: 'X-Ray - Chest', code: 'CPT-71046', price: 125.00 },
  { name: 'EKG', code: 'CPT-93000', price: 95.00 },
];

export function NewInvoiceModal({ open, onClose, onCreateInvoice }: NewInvoiceModalProps) {
  const [aiCoding, setAiCoding] = useState(false);
  const [suggestedCodes, setSuggestedCodes] = useState<Array<{
    service: string;
    code: string;
    price: number;
    reason: string;
  }>>([]);
  const [lineItems, setLineItems] = useState<Array<{
    service: string;
    code: string;
    price: number;
  }>>([]);
  const [formData, setFormData] = useState({
    patientName: '',
    patientId: '',
    insuranceProvider: '',
    dateOfService: '',
    diagnosis: '',
    notes: '',
  });

  const addLineItem = (item: typeof commonServices[0]) => {
    setLineItems([...lineItems, item]);
  };

  const removeLineItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    return lineItems.reduce((sum, item) => sum + item.price, 0);
  };

  const handleAICoding = () => {
    setAiCoding(true);
    setTimeout(() => {
      // Simulate AI suggesting codes based on diagnosis and trends
      const diagnosis = formData.diagnosis.toLowerCase();
      const suggestions = [];
      
      if (diagnosis.includes('physical') || diagnosis.includes('wellness') || diagnosis.includes('checkup')) {
        suggestions.push({
          service: 'Annual Physical Exam',
          code: 'CPT-99385',
          price: 450.00,
          reason: 'Common for wellness visits'
        });
        suggestions.push({
          service: 'Lab Tests - Comprehensive',
          code: 'CPT-80053',
          price: 180.00,
          reason: 'Frequently ordered with physicals'
        });
        suggestions.push({
          service: 'EKG',
          code: 'CPT-93000',
          price: 95.00,
          reason: 'Standard cardiac screening'
        });
      } else if (diagnosis.includes('hypertension') || diagnosis.includes('blood pressure')) {
        suggestions.push({
          service: 'Office Visit - Established',
          code: 'CPT-99213',
          price: 275.00,
          reason: 'Standard follow-up visit'
        });
        suggestions.push({
          service: 'EKG',
          code: 'CPT-93000',
          price: 95.00,
          reason: 'Cardiac monitoring'
        });
        suggestions.push({
          service: 'Lab Tests - Comprehensive',
          code: 'CPT-80053',
          price: 180.00,
          reason: 'Blood work for monitoring'
        });
      } else if (diagnosis.includes('respiratory') || diagnosis.includes('cough') || diagnosis.includes('breathing')) {
        suggestions.push({
          service: 'Office Visit - Established',
          code: 'CPT-99213',
          price: 275.00,
          reason: 'Standard consultation'
        });
        suggestions.push({
          service: 'X-Ray - Chest',
          code: 'CPT-71046',
          price: 125.00,
          reason: 'Lung examination'
        });
      } else {
        // Default suggestions based on trends
        suggestions.push({
          service: 'Office Visit - Established',
          code: 'CPT-99213',
          price: 275.00,
          reason: 'Most common visit type'
        });
        suggestions.push({
          service: 'Lab Tests - Comprehensive',
          code: 'CPT-80053',
          price: 180.00,
          reason: 'Trending this month'
        });
      }
      
      setSuggestedCodes(suggestions);
      setAiCoding(false);
    }, 1500);
  };

  const addSuggestedItem = (item: typeof suggestedCodes[0]) => {
    addLineItem({ service: item.service, code: item.code, price: item.price });
    // Remove from suggested codes after adding
    setSuggestedCodes(suggestedCodes.filter(s => s.code !== item.code));
  };

  const handleCreateInvoice = () => {
    const invoice = {
      id: 'INV-' + Math.random().toString(36).substr(2, 4).toUpperCase(),
      patient: formData.patientName,
      patientId: formData.patientId,
      amount: calculateTotal(),
      service: lineItems.map(item => item.service).join(', '),
      date: formData.dateOfService,
      dueDate: new Date(new Date(formData.dateOfService).getTime() + 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
      status: 'unpaid',
      insurance: formData.insuranceProvider,
      lineItems: lineItems,
    };
    onCreateInvoice(invoice);
    onClose();
    // Reset
    setLineItems([]);
    setFormData({
      patientName: '',
      patientId: '',
      insuranceProvider: '',
      dateOfService: '',
      diagnosis: '',
      notes: '',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-[#0078B7]" />
            Create New Invoice
            <Badge className="ml-2 bg-[#00BFA6]/10 text-[#00BFA6] border-0">
              <Sparkles className="w-3 h-3 mr-1" />
              Smart Coding
            </Badge>
          </DialogTitle>
          <DialogDescription>
            AI will suggest appropriate billing codes based on diagnosis and services
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Patient Information */}
          <div className="space-y-4">
            <h3 className="text-sm flex items-center gap-2 p-3 bg-[#F7F9FC] rounded-lg">
              <User className="w-4 h-4 text-[#0078B7]" />
              Patient Information
            </h3>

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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                <Input
                  id="insuranceProvider"
                  value={formData.insuranceProvider}
                  onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
                  placeholder="Blue Cross, Aetna, etc."
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="dateOfService">Date of Service *</Label>
                <Input
                  id="dateOfService"
                  type="date"
                  value={formData.dateOfService}
                  onChange={(e) => setFormData({ ...formData, dateOfService: e.target.value })}
                  className="mt-1.5"
                />
              </div>
            </div>
          </div>

          {/* Diagnosis & AI Coding */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-[#F7F9FC] rounded-lg">
              <FileText className="w-4 h-4 text-[#0078B7]" />
              <h3 className="text-sm">Diagnosis & Services</h3>
            </div>

            <div>
              <Label htmlFor="diagnosis">Primary Diagnosis *</Label>
              <Input
                id="diagnosis"
                value={formData.diagnosis}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                placeholder="e.g., Hypertension, Annual wellness exam"
                className="mt-1.5"
              />
            </div>

            {/* AI Suggest Codes Button - Below Primary Diagnosis */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleAICoding}
              disabled={!formData.diagnosis || aiCoding}
              className="w-full border-[#00BFA6] text-[#00BFA6] hover:bg-[#00BFA6]/10"
            >
              <Sparkles className={`w-3.5 h-3.5 mr-1.5 ${aiCoding ? 'animate-pulse' : ''}`} />
              {aiCoding ? 'Analyzing...' : 'AI Suggest Codes'}
            </Button>

            {aiCoding && (
              <div className="p-3 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#00BFA6] animate-pulse" />
                  <p className="text-sm text-[#00BFA6]">
                    AI is analyzing diagnosis and suggesting appropriate billing codes...
                  </p>
                </div>
              </div>
            )}

            {/* AI Suggested Codes - Shows after AI analysis */}
            {!aiCoding && suggestedCodes.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#00BFA6]" />
                  <Label className="text-[#00BFA6]">AI Suggested Codes (Quick Add)</Label>
                  <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] border-0 text-xs">
                    Based on trends
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {suggestedCodes.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => addSuggestedItem(suggestion)}
                      className="p-3 rounded-lg border-2 border-[#00BFA6]/30 bg-[#00BFA6]/5 hover:border-[#00BFA6] hover:bg-[#00BFA6]/10 transition-all text-left group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm">{suggestion.service}</p>
                        <Plus className="w-4 h-4 text-[#00BFA6] group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                        <span>{suggestion.code}</span>
                        <span className="text-[#00BFA6]">${suggestion.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-[#00BFA6]">
                        <Sparkles className="w-3 h-3" />
                        <span>{suggestion.reason}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Add Services */}
          <div>
            <Label>Common Services (Quick Add)</Label>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              {commonServices.map((service, idx) => (
                <button
                  key={idx}
                  onClick={() => addLineItem(service)}
                  className="p-3 rounded-lg border border-gray-200 hover:border-[#0078B7] hover:bg-[#0078B7]/5 transition-all text-left"
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm">{service.name}</p>
                    <Plus className="w-4 h-4 text-[#0078B7]" />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{service.code}</span>
                    <span className="text-[#0078B7]">${service.price.toFixed(2)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Line Items */}
          {lineItems.length > 0 && (
            <div className="space-y-3">
              <Label>Invoice Line Items</Label>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-[#F7F9FC]">
                    <tr className="text-xs text-gray-600">
                      <th className="text-left p-3">Service</th>
                      <th className="text-left p-3">Code</th>
                      <th className="text-right p-3">Amount</th>
                      <th className="w-12"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {lineItems.map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-3 text-sm">{item.service}</td>
                        <td className="p-3 text-sm text-gray-600">{item.code}</td>
                        <td className="p-3 text-sm text-right">${item.price.toFixed(2)}</td>
                        <td className="p-3">
                          <button
                            onClick={() => removeLineItem(idx)}
                            className="text-[#EB5757] hover:bg-[#EB5757]/10 p-1 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-[#F7F9FC] border-t-2 border-gray-300">
                    <tr>
                      <td colSpan={2} className="p-3 text-sm">
                        Total
                      </td>
                      <td className="p-3 text-sm text-right">
                        <span className="text-lg text-[#0078B7]">
                          ${calculateTotal().toFixed(2)}
                        </span>
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* Notes */}
          <div>
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any additional information for billing..."
              className="mt-1.5"
            />
          </div>

          {/* Summary */}
          {lineItems.length > 0 && (
            <div className="p-4 bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00BFA6] mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-[#00BFA6] mb-1">Invoice Ready</p>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{lineItems.length} line item{lineItems.length > 1 ? 's' : ''}</span>
                    <span>Due in 30 days</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-[#00BFA6] hover:bg-[#00a890]"
              onClick={handleCreateInvoice}
              disabled={
                !formData.patientName ||
                !formData.dateOfService ||
                !formData.diagnosis ||
                lineItems.length === 0
              }
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
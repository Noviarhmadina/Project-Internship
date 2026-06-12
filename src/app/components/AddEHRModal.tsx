import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { CheckCircle2, Database } from 'lucide-react';

const availableEHRs = [
  { id: 'epic', name: 'Epic', description: 'Epic Systems EHR' },
  { id: 'cerner', name: 'Cerner', description: 'Oracle Cerner' },
  { id: 'athena', name: 'athenahealth', description: 'athenaOne Platform' },
  { id: 'openemr', name: 'OpenEMR', description: 'Open Source EHR' },
  { id: 'eclinicalworks', name: 'eClinicalWorks', description: 'eCW EHR System' },
  { id: 'allscripts', name: 'Allscripts', description: 'Allscripts EHR' },
  { id: 'nextgen', name: 'NextGen', description: 'NextGen Healthcare' },
  { id: 'meditech', name: 'MEDITECH', description: 'MEDITECH EHR' },
];

interface AddEHRModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConnect: (ehrId: string) => void;
}

export function AddEHRModal({ open, onOpenChange, onConnect }: AddEHRModalProps) {
  const [selectedEHR, setSelectedEHR] = useState('');
  const [step, setStep] = useState<'select' | 'connecting' | 'success'>('select');

  const handleConnect = () => {
    if (!selectedEHR) return;
    
    setStep('connecting');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onConnect(selectedEHR);
        onOpenChange(false);
        setStep('select');
        setSelectedEHR('');
      }, 2000);
    }, 1500);
  };

  const handleCancel = () => {
    onOpenChange(false);
    setTimeout(() => {
      setStep('select');
      setSelectedEHR('');
    }, 200);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {step === 'select' && (
          <>
            <DialogHeader>
              <DialogTitle>Connect EHR System</DialogTitle>
              <DialogDescription>
                Select an EHR system to connect to MantraAssist
              </DialogDescription>
            </DialogHeader>

            <div className="py-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="ehr-select">Select EHR System</Label>
                  <Select value={selectedEHR} onValueChange={setSelectedEHR}>
                    <SelectTrigger id="ehr-select" className="mt-1.5">
                      <SelectValue placeholder="Choose an EHR system..." />
                    </SelectTrigger>
                    <SelectContent>
                      {availableEHRs.map((ehr) => (
                        <SelectItem key={ehr.id} value={ehr.id}>
                          <div className="flex flex-col">
                            <span>{ehr.name}</span>
                            <span className="text-xs text-gray-500">{ehr.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-[#F2F8FF] rounded-lg p-3 border border-[#0078B7]/20">
                  <p className="text-xs text-[#0078B7]">
                    <strong>OAuth Authentication:</strong> You'll be redirected to authorize MantraAssist to access your EHR data securely.
                  </p>
                </div>
              </div>
            </div>

            <DialogFooter className="flex gap-2">
              <Button variant="outline" onClick={handleCancel} className="flex-1">
                Cancel
              </Button>
              <Button
                className="flex-1 bg-[#0078B7] hover:bg-[#006399]"
                onClick={handleConnect}
                disabled={!selectedEHR}
              >
                Connect
              </Button>
            </DialogFooter>
          </>
        )}

        {step === 'connecting' && (
          <div className="py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-[#0078B7]/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Database className="w-8 h-8 text-[#0078B7]" />
            </div>
            <h3 className="text-lg mb-2">Connecting to {availableEHRs.find(e => e.id === selectedEHR)?.name}</h3>
            <p className="text-sm text-gray-600">
              Establishing secure OAuth connection...
            </p>
          </div>
        )}

        {step === 'success' && (
          <div className="py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-[#00BFA6]/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-[#00BFA6]" />
            </div>
            <h3 className="text-lg mb-2">Connected Successfully!</h3>
            <p className="text-sm text-gray-600">
              {availableEHRs.find(e => e.id === selectedEHR)?.name} is now connected to MantraAssist
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

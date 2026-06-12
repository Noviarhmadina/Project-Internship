import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { CheckCircle2, Database } from 'lucide-react';

interface EHRConnectionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  connected?: boolean;
}

const permissions = [
  'Read patient demographics',
  'Read & write appointments',
  'Access limited clinical notes',
  'Read medication lists',
  'Write billing codes',
];

export function EHRConnectionModal({ open, onOpenChange, connected = false }: EHRConnectionModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-[#0078B7]/10 flex items-center justify-center">
              <Database className="w-6 h-6 text-[#0078B7]" />
            </div>
            <div>
              <DialogTitle>Connect to EHR</DialogTitle>
              <DialogDescription>OpenEMR</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {!connected ? (
          <>
            <div className="py-4">
              <p className="text-sm mb-4">MantraAssist will be able to:</p>
              <div className="space-y-3">
                {permissions.map((permission, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00BFA6] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{permission}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 rounded-lg p-3 border border-amber-200 mb-4">
              <p className="text-xs text-amber-900">
                <strong>Security Notice:</strong> All data is transmitted securely using industry-standard encryption. MantraAssist complies with HIPAA regulations.
              </p>
            </div>

            <DialogFooter className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-[#0078B7] hover:bg-[#006399]"
                onClick={() => {}}
              >
                Authorize
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <div className="py-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#00BFA6]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#00BFA6]" />
              </div>
              <h3 className="text-lg mb-2">Successfully Connected!</h3>
              <p className="text-sm text-gray-600">
                MantraAssist is now connected to OpenEMR
              </p>
            </div>

            <DialogFooter>
              <Button
                className="w-full bg-[#0078B7] hover:bg-[#006399]"
                onClick={() => onOpenChange(false)}
              >
                Done
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
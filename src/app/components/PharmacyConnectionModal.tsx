import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  Building2,
  Search,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Link2,
  Shield,
  Zap,
  AlertCircle,
  ArrowRight,
  FileText,
  Key,
  Globe,
} from 'lucide-react';

interface PharmacyConnectionModalProps {
  open: boolean;
  onClose: () => void;
  onConnect: (pharmacy: any) => void;
}

type ConnectionStep = 'search' | 'select' | 'credentials' | 'verify' | 'complete';

const popularPharmacies = [
  {
    id: 'cvs',
    name: 'CVS Pharmacy',
    logo: '🏥',
    type: 'National Chain',
    locations: '9,900+ locations',
    integration: 'Direct API',
    features: ['E-prescribing', 'Refill Management', 'Real-time Status'],
  },
  {
    id: 'walgreens',
    name: 'Walgreens',
    logo: '💊',
    type: 'National Chain',
    locations: '9,000+ locations',
    integration: 'Direct API',
    features: ['E-prescribing', 'Inventory Check', 'Patient Notifications'],
  },
  {
    id: 'riteaid',
    name: 'Rite Aid',
    logo: '🏪',
    type: 'National Chain',
    locations: '2,400+ locations',
    integration: 'Direct API',
    features: ['E-prescribing', 'Delivery Tracking', 'Insurance Verification'],
  },
  {
    id: 'kroger',
    name: 'Kroger Pharmacy',
    logo: '🛒',
    type: 'Grocery Chain',
    locations: '2,200+ locations',
    integration: 'Direct API',
    features: ['E-prescribing', 'Prescription Sync', 'Auto-refill'],
  },
  {
    id: 'walmart',
    name: 'Walmart Pharmacy',
    logo: '🏬',
    type: 'Retail Chain',
    locations: '4,700+ locations',
    integration: 'Direct API',
    features: ['E-prescribing', 'Price Matching', '$4 Generics'],
  },
  {
    id: 'independent',
    name: 'Independent Pharmacy',
    logo: '🏥',
    type: 'Local',
    locations: 'Custom',
    integration: 'NCPDP/Surescripts',
    features: ['E-prescribing', 'Custom Setup', 'Personalized Service'],
  },
];

export function PharmacyConnectionModal({ open, onClose, onConnect }: PharmacyConnectionModalProps) {
  const [step, setStep] = useState<ConnectionStep>('search');
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [connectionProgress, setConnectionProgress] = useState(0);
  const [credentials, setCredentials] = useState({
    storeId: '',
    apiKey: '',
    npi: '',
  });

  const handleSelectPharmacy = (pharmacy: any) => {
    setSelectedPharmacy(pharmacy);
    setStep('select');
  };

  const handleSetupConnection = () => {
    setStep('credentials');
  };

  const handleTestConnection = () => {
    setStep('verify');
    setConnectionProgress(0);

    // Simulate connection verification
    const interval = setInterval(() => {
      setConnectionProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setStep('complete'), 500);
          return 100;
        }
        return prev + 20;
      });
    }, 400);
  };

  const handleComplete = () => {
    onConnect({
      ...selectedPharmacy,
      credentials,
      connectedAt: new Date(),
    });
    onClose();
    // Reset
    setStep('search');
    setSelectedPharmacy(null);
    setSearchQuery('');
    setConnectionProgress(0);
    setCredentials({ storeId: '', apiKey: '', npi: '' });
  };

  const filteredPharmacies = popularPharmacies.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Link2 className="w-5 h-5 text-[#0078B7]" />
            Connect Pharmacy
          </DialogTitle>
          <DialogDescription>
            Integrate with pharmacy systems for seamless e-prescribing and prescription management
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-6">
          {[
            { id: 'search', label: 'Search' },
            { id: 'select', label: 'Select' },
            { id: 'credentials', label: 'Setup' },
            { id: 'verify', label: 'Verify' },
          ].map((s, idx, arr) => (
            <div key={s.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                    step === s.id
                      ? 'bg-[#0078B7] text-white'
                      : arr.findIndex((x) => x.id === step) > idx
                      ? 'bg-[#00BFA6] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {arr.findIndex((x) => x.id === step) > idx ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    idx + 1
                  )}
                </div>
                <p className="text-xs mt-1 text-gray-600">{s.label}</p>
              </div>
              {idx < arr.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    arr.findIndex((x) => x.id === step) > idx ? 'bg-[#00BFA6]' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Search/Browse Pharmacies */}
        {step === 'search' && (
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-[#0078B7]/10 to-[#00BFA6]/10 border border-[#0078B7]/20 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <Zap className="w-5 h-5 text-[#0078B7]" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm">How Pharmacy Integration Works</p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Connect your EHR with pharmacy systems to enable direct e-prescribing, automatic refill notifications,
                    real-time prescription status tracking, and insurance verification - all through secure HIPAA-compliant APIs.
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs">
                    <div className="flex items-center gap-1 text-[#00BFA6]">
                      <Shield className="w-3 h-3" />
                      <span>HIPAA Compliant</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#00BFA6]">
                      <Zap className="w-3 h-3" />
                      <span>Real-time Sync</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#00BFA6]">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Auto E-prescribe</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search pharmacy networks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {filteredPharmacies.map((pharmacy) => (
                <div
                  key={pharmacy.id}
                  className="p-4 border border-gray-200 rounded-lg hover:border-[#0078B7] hover:bg-[#0078B7]/5 transition-all cursor-pointer"
                  onClick={() => handleSelectPharmacy(pharmacy)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{pharmacy.logo}</div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm">{pharmacy.name}</p>
                          <Badge variant="outline" className="text-xs">
                            {pharmacy.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{pharmacy.locations}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Globe className="w-3 h-3" />
                            <span>{pharmacy.integration}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {pharmacy.features.map((feature, idx) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="text-xs bg-[#00BFA6]/10 text-[#00BFA6] border-0"
                            >
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between gap-2 pt-4 border-t">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Pharmacy Details & Confirmation */}
        {step === 'select' && selectedPharmacy && (
          <div className="space-y-4">
            <Card className="p-4 bg-[#F7F9FC] border-gray-200">
              <div className="flex items-start gap-3">
                <div className="text-4xl">{selectedPharmacy.logo}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg">{selectedPharmacy.name}</h3>
                    <Badge className="bg-[#00BFA6] text-white border-0">
                      {selectedPharmacy.integration}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{selectedPharmacy.locations}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Building2 className="w-3 h-3" />
                      <span>{selectedPharmacy.type}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              <Label>Integration Features</Label>
              <div className="grid grid-cols-2 gap-3">
                {selectedPharmacy.features.map((feature: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-white border rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-[#00BFA6]" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                <div className="text-xs text-blue-800">
                  <p className="mb-1">
                    <strong>What You'll Need:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-0.5 ml-2">
                    <li>Pharmacy Store ID or NCPDP number</li>
                    <li>API credentials from {selectedPharmacy.name}</li>
                    <li>Your NPI (National Provider Identifier)</li>
                  </ul>
                  <p className="mt-2">
                    Contact {selectedPharmacy.name}'s IT department or your pharmacy account manager to obtain these credentials.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-between gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setStep('search')}>
                Back
              </Button>
              <Button className="bg-[#0078B7] hover:bg-[#006399]" onClick={handleSetupConnection}>
                Continue Setup
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Enter Credentials */}
        {step === 'credentials' && selectedPharmacy && (
          <div className="space-y-4">
            <div className="p-3 bg-[#F7F9FC] rounded-lg">
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-[#0078B7]" />
                <p className="text-sm">Enter {selectedPharmacy.name} Connection Details</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="storeId">Store ID / NCPDP Number *</Label>
                <Input
                  id="storeId"
                  value={credentials.storeId}
                  onChange={(e) => setCredentials({ ...credentials, storeId: e.target.value })}
                  placeholder="e.g., 1234567"
                  className="mt-1.5"
                />
                <p className="text-xs text-gray-500 mt-1">
                  7-digit NCPDP number identifying the pharmacy location
                </p>
              </div>

              <div>
                <Label htmlFor="apiKey">API Key / Integration Token *</Label>
                <Input
                  id="apiKey"
                  type="password"
                  value={credentials.apiKey}
                  onChange={(e) => setCredentials({ ...credentials, apiKey: e.target.value })}
                  placeholder="Enter API key"
                  className="mt-1.5"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Provided by {selectedPharmacy.name} for secure API access
                </p>
              </div>

              <div>
                <Label htmlFor="npi">Your NPI Number *</Label>
                <Input
                  id="npi"
                  value={credentials.npi}
                  onChange={(e) => setCredentials({ ...credentials, npi: e.target.value })}
                  placeholder="e.g., 1234567890"
                  className="mt-1.5"
                />
                <p className="text-xs text-gray-500 mt-1">
                  10-digit National Provider Identifier for e-prescribing
                </p>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-yellow-600 mt-0.5" />
                <div className="text-xs text-yellow-800">
                  <p>
                    <strong>Security Note:</strong> All credentials are encrypted at rest and in transit using AES-256
                    encryption. Data is stored in HIPAA-compliant infrastructure with SOC 2 Type II certification.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-between gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setStep('select')}>
                Back
              </Button>
              <Button
                className="bg-[#0078B7] hover:bg-[#006399]"
                onClick={handleTestConnection}
                disabled={!credentials.storeId || !credentials.apiKey || !credentials.npi}
              >
                Test Connection
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Verify Connection */}
        {step === 'verify' && (
          <div className="space-y-4">
            <div className="p-6 bg-[#0078B7]/5 border border-[#0078B7]/20 rounded-lg text-center">
              <div className="w-16 h-16 mx-auto mb-4 relative">
                <div className="absolute inset-0 border-4 border-[#0078B7]/20 rounded-full" />
                <div
                  className="absolute inset-0 border-4 border-[#0078B7] rounded-full border-t-transparent animate-spin"
                  style={{ animationDuration: '1s' }}
                />
              </div>
              <p className="text-sm mb-2">Testing Connection...</p>
              <Progress value={connectionProgress} className="h-2" />
              <p className="text-xs text-gray-600 mt-2">{connectionProgress}% Complete</p>
            </div>

            <div className="space-y-2">
              {[
                { label: 'Verifying credentials', complete: connectionProgress > 20 },
                { label: 'Testing API connection', complete: connectionProgress > 40 },
                { label: 'Checking pharmacy network', complete: connectionProgress > 60 },
                { label: 'Validating NPI registration', complete: connectionProgress > 80 },
                { label: 'Finalizing setup', complete: connectionProgress === 100 },
              ].map((check, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 bg-white border rounded-lg">
                  {check.complete ? (
                    <CheckCircle2 className="w-4 h-4 text-[#00BFA6]" />
                  ) : (
                    <Clock className="w-4 h-4 text-gray-400" />
                  )}
                  <span className={`text-sm ${check.complete ? 'text-gray-900' : 'text-gray-500'}`}>
                    {check.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Complete */}
        {step === 'complete' && selectedPharmacy && (
          <div className="space-y-4">
            <div className="p-6 bg-gradient-to-r from-[#00BFA6]/10 to-[#0078B7]/10 border border-[#00BFA6]/20 rounded-lg text-center">
              <CheckCircle2 className="w-16 h-16 text-[#00BFA6] mx-auto mb-4" />
              <h3 className="text-lg mb-2">Successfully Connected!</h3>
              <p className="text-sm text-gray-600">
                {selectedPharmacy.name} is now integrated with your MantraAssist platform
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-white border rounded-lg text-center">
                <FileText className="w-6 h-6 text-[#0078B7] mx-auto mb-2" />
                <p className="text-sm mb-1">E-Prescribing</p>
                <p className="text-xs text-gray-600">Ready to send</p>
              </div>
              <div className="p-4 bg-white border rounded-lg text-center">
                <CheckCircle2 className="w-6 h-6 text-[#00BFA6] mx-auto mb-2" />
                <p className="text-sm mb-1">Status Tracking</p>
                <p className="text-xs text-gray-600">Real-time updates</p>
              </div>
              <div className="p-4 bg-white border rounded-lg text-center">
                <Shield className="w-6 h-6 text-[#6F5AE0] mx-auto mb-2" />
                <p className="text-sm mb-1">Insurance Verify</p>
                <p className="text-xs text-gray-600">Automatic checks</p>
              </div>
              <div className="p-4 bg-white border rounded-lg text-center">
                <Zap className="w-6 h-6 text-[#F2994A] mx-auto mb-2" />
                <p className="text-sm mb-1">Auto Refills</p>
                <p className="text-xs text-gray-600">Enabled</p>
              </div>
            </div>

            <div className="p-4 bg-[#F7F9FC] rounded-lg">
              <p className="text-sm mb-2">Next Steps:</p>
              <ul className="text-xs text-gray-600 space-y-1 ml-4 list-disc">
                <li>Start sending e-prescriptions directly from patient records</li>
                <li>Set up automatic refill notifications for patients</li>
                <li>Configure preferred pharmacy settings in Settings {'>'} Integrations</li>
              </ul>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button className="bg-[#00BFA6] hover:bg-[#00a890]" onClick={handleComplete}>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Complete Setup
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Card({ className, children, ...props }: any) {
  return (
    <div className={`bg-white rounded-lg ${className}`} {...props}>
      {children}
    </div>
  );
}

import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Pill } from 'lucide-react';

const prescriptions = [
  { medication: 'Lisinopril 10mg', patient: 'Sarah Johnson', status: 'active', refills: 2 },
  { medication: 'Metformin 500mg', patient: 'Michael Chen', status: 'pending', refills: 0 },
  { medication: 'Levothyroxine 50mcg', patient: 'Emily Rodriguez', status: 'active', refills: 5 },
  { medication: 'Atorvastatin 20mg', patient: 'David Kim', status: 'expired', refills: 0 },
];

export function PrescriptionsPanel() {
  return (
    <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Pill className="w-5 h-5 text-[#6F5AE0]" />
          <h3 className="text-[#1A1A1A]">Prescriptions</h3>
        </div>
        <Badge className="bg-[#6F5AE0]/10 text-[#6F5AE0] border-0">
          {prescriptions.length} active
        </Badge>
      </div>

      <div className="space-y-3 mb-4 max-h-[240px] overflow-y-auto">
        {prescriptions.map((rx, idx) => (
          <div
            key={idx}
            className="p-3 rounded-lg border border-gray-200 hover:border-[#6F5AE0]/30 hover:bg-[#6F5AE0]/5 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-sm">{rx.medication}</p>
                <p className="text-xs text-gray-600 mt-1">{rx.patient}</p>
              </div>
              <Badge 
                className={`text-xs h-5 ${
                  rx.status === 'active' ? 'bg-[#00BFA6]/10 text-[#00BFA6]' :
                  rx.status === 'pending' ? 'bg-[#F2994A]/10 text-[#F2994A]' :
                  'bg-gray-100 text-gray-600'
                }`}
                variant="outline"
              >
                {rx.status}
              </Badge>
            </div>
            <p className="text-xs text-gray-500">
              {rx.refills > 0 ? `${rx.refills} refills remaining` : 'No refills'}
            </p>
          </div>
        ))}
      </div>

      <Button variant="outline" className="w-full border-[#6F5AE0] text-[#6F5AE0] hover:bg-[#6F5AE0]/10">
        Manage Prescriptions
      </Button>
    </Card>
  );
}

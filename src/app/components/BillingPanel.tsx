import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { DollarSign } from 'lucide-react';

const invoices = [
  { id: 'INV-1024', patient: 'Sarah Johnson', amount: 250, status: 'paid', date: 'Oct 28' },
  { id: 'INV-1023', patient: 'Michael Chen', amount: 180, status: 'pending', date: 'Oct 25' },
  { id: 'INV-1022', patient: 'Emily Rodriguez', amount: 340, status: 'overdue', date: 'Oct 15' },
  { id: 'INV-1021', patient: 'David Kim', amount: 195, status: 'paid', date: 'Oct 12' },
];

export function BillingPanel() {
  return (
    <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-[#00BFA6]" />
          <h3 className="text-[#1A1A1A]">Billing & Payments</h3>
        </div>
        <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] border-0">
          $965 pending
        </Badge>
      </div>

      <div className="space-y-3 mb-4 max-h-[240px] overflow-y-auto">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="p-3 rounded-lg border border-gray-200 hover:border-[#00BFA6]/30 hover:bg-[#00BFA6]/5 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-sm">{invoice.id}</p>
                <p className="text-xs text-gray-600 mt-1">{invoice.patient}</p>
              </div>
              <Badge 
                className={`text-xs h-5 ${
                  invoice.status === 'paid' ? 'bg-[#00BFA6]/10 text-[#00BFA6]' :
                  invoice.status === 'pending' ? 'bg-[#F2994A]/10 text-[#F2994A]' :
                  'bg-[#EB5757]/10 text-[#EB5757]'
                }`}
                variant="outline"
              >
                {invoice.status}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm">${invoice.amount}</p>
              <p className="text-xs text-gray-500">{invoice.date}</p>
            </div>
          </div>
        ))}
      </div>

      <Button variant="outline" className="w-full border-[#00BFA6] text-[#00BFA6] hover:bg-[#00BFA6]/10">
        Open Billing
      </Button>
    </Card>
  );
}

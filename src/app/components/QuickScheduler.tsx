import { Card } from './ui/card';
import { Button } from './ui/button';
import { Calendar, Clock } from 'lucide-react';

const availableSlots = [
  { day: 'Mon', date: 'Nov 4', time: '2:00 PM' },
  { day: 'Mon', date: 'Nov 4', time: '3:30 PM' },
  { day: 'Tue', date: 'Nov 5', time: '10:00 AM' },
  { day: 'Tue', date: 'Nov 5', time: '11:30 AM' },
  { day: 'Wed', date: 'Nov 6', time: '1:00 PM' },
  { day: 'Wed', date: 'Nov 6', time: '4:00 PM' },
];

export function QuickScheduler() {
  return (
    <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-[#0078B7]" />
        <h3 className="text-[#1A1A1A]">Quick Scheduler</h3>
      </div>
      
      <p className="text-xs text-gray-600 mb-4">Next available appointments</p>
      
      <div className="space-y-2 mb-4 max-h-[240px] overflow-y-auto">
        {availableSlots.map((slot, idx) => (
          <button
            key={idx}
            className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-[#0078B7] hover:bg-[#F2F8FF] transition-colors text-left"
          >
            <div>
              <p className="text-sm">{slot.day}, {slot.date}</p>
              <p className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                <Clock className="w-3 h-3" />
                {slot.time}
              </p>
            </div>
            <div className="w-2 h-2 rounded-full bg-[#00BFA6]"></div>
          </button>
        ))}
      </div>
      
      <Button className="w-full bg-[#0078B7] hover:bg-[#006399]">
        Book Appointment
      </Button>
    </Card>
  );
}

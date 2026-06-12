import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Search, Filter, UserPlus, Phone, Mail, Calendar, FileText, MoreVertical } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';

const patients = [
  {
    id: 1,
    name: 'Sarah Johnson',
    age: 34,
    gender: 'Female',
    lastVisit: '2025-10-28',
    nextAppt: '2025-11-15',
    status: 'active',
    phone: '(555) 123-4567',
    email: 'sarah.j@email.com',
    insurance: 'Blue Cross',
    conditions: ['Hypertension', 'Type 2 Diabetes']
  },
  {
    id: 2,
    name: 'Michael Chen',
    age: 42,
    gender: 'Male',
    lastVisit: '2025-10-25',
    nextAppt: '2025-11-08',
    status: 'active',
    phone: '(555) 234-5678',
    email: 'mchen@email.com',
    insurance: 'Aetna',
    conditions: ['High Cholesterol']
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    age: 28,
    gender: 'Female',
    lastVisit: '2025-10-15',
    nextAppt: null,
    status: 'inactive',
    phone: '(555) 345-6789',
    email: 'emily.r@email.com',
    insurance: 'UnitedHealth',
    conditions: []
  },
  {
    id: 4,
    name: 'David Kim',
    age: 56,
    gender: 'Male',
    lastVisit: '2025-10-30',
    nextAppt: '2025-11-12',
    status: 'active',
    phone: '(555) 456-7890',
    email: 'dkim@email.com',
    insurance: 'Cigna',
    conditions: ['Asthma', 'Seasonal Allergies']
  },
  {
    id: 5,
    name: 'Jennifer Martinez',
    age: 31,
    gender: 'Female',
    lastVisit: '2025-11-01',
    nextAppt: '2025-11-20',
    status: 'active',
    phone: '(555) 567-8901',
    email: 'jmartinez@email.com',
    insurance: 'Blue Cross',
    conditions: ['Pregnancy - 24 weeks']
  },
  {
    id: 6,
    name: 'Robert Thompson',
    age: 48,
    gender: 'Male',
    lastVisit: '2025-09-20',
    nextAppt: null,
    status: 'inactive',
    phone: '(555) 678-9012',
    email: 'rthompson@email.com',
    insurance: 'Medicare',
    conditions: ['Arthritis']
  },
];

interface PatientsPageProps {
  onNewIntake: () => void;
}

export function PatientsPage({ onNewIntake }: PatientsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<typeof patients[0] | null>(null);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl text-[#1A1A1A] mb-2">Patients</h1>
        <p className="text-sm text-gray-600">Manage patient records and information</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="col-span-2">
          <Card className="bg-white border-gray-200 rounded-xl shadow-sm">
            {/* Search and Filters */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search patients by name, email, or phone..."
                    className="pl-10 bg-[#F7F9FC]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
                <Button className="bg-[#0078B7] hover:bg-[#006399]" onClick={onNewIntake}>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Patient
                </Button>
              </div>
            </div>

            {/* Patient List */}
            <div className="divide-y divide-gray-100">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className={`p-4 hover:bg-[#F7F9FC] cursor-pointer transition-colors ${
                    selectedPatient?.id === patient.id ? 'bg-[#F2F8FF]' : ''
                  }`}
                  onClick={() => setSelectedPatient(patient)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#0078B7]/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm text-[#0078B7]">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm">{patient.name}</p>
                          <Badge 
                            className={`text-xs h-5 ${
                              patient.status === 'active' 
                                ? 'bg-[#00BFA6]/10 text-[#00BFA6]' 
                                : 'bg-gray-100 text-gray-600'
                            }`}
                            variant="outline"
                          >
                            {patient.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">
                          {patient.age}y • {patient.gender} • {patient.insurance}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            Last: {new Date(patient.lastVisit).toLocaleDateString()}
                          </span>
                          {patient.nextAppt && (
                            <span className="text-xs text-[#0078B7] flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Next: {new Date(patient.nextAppt).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Schedule Appointment</DropdownMenuItem>
                        <DropdownMenuItem>Send Message</DropdownMenuItem>
                        <DropdownMenuItem>View History</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Patient Details */}
        <div>
          {selectedPatient ? (
            <Card className="bg-white border-gray-200 rounded-xl shadow-sm p-5 sticky top-6">
              <div className="mb-4">
                <div className="w-16 h-16 rounded-full bg-[#0078B7]/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl text-[#0078B7]">
                    {selectedPatient.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-center mb-1">{selectedPatient.name}</h3>
                <p className="text-xs text-gray-600 text-center">
                  {selectedPatient.age} years • {selectedPatient.gender}
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Contact</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{selectedPatient.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{selectedPatient.email}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-600 mb-1">Insurance</p>
                  <p className="text-sm">{selectedPatient.insurance}</p>
                </div>

                {selectedPatient.conditions.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-600 mb-2">Active Conditions</p>
                    <div className="space-y-1">
                      {selectedPatient.conditions.map((condition, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="text-xs bg-amber-50 text-amber-700 border-amber-200"
                        >
                          {condition}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-xs text-gray-600 mb-1">Appointments</p>
                  <div className="space-y-2">
                    <p className="text-sm">
                      Last Visit: {new Date(selectedPatient.lastVisit).toLocaleDateString()}
                    </p>
                    {selectedPatient.nextAppt && (
                      <p className="text-sm text-[#0078B7]">
                        Next: {new Date(selectedPatient.nextAppt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Button className="w-full bg-[#0078B7] hover:bg-[#006399]">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Appointment
                </Button>
                <Button variant="outline" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  View Records
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="bg-white border-gray-200 rounded-xl shadow-sm p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-sm text-gray-600">
                Select a patient to view details
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

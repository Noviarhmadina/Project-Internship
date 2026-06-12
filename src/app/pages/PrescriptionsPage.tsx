import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { PharmacyConnectionModal } from '../components/PharmacyConnectionModal';
import {
  Pill,
  Search,
  Filter,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  User,
  Calendar,
  Building2,
  Link2,
} from 'lucide-react';

const activePrescriptions = [
  {
    id: 1,
    patient: 'Sarah Johnson',
    patientId: 'PT-2847',
    medication: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    quantity: 30,
    refills: 2,
    prescriber: 'Dr. Sarah Johnson',
    pharmacy: 'CVS Pharmacy #4521',
    status: 'active',
    issued: '2024-10-15',
    expires: '2025-10-15',
  },
  {
    id: 2,
    patient: 'Michael Chen',
    patientId: 'PT-2156',
    medication: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    quantity: 60,
    refills: 5,
    prescriber: 'Dr. Michael Chen',
    pharmacy: 'Walgreens #8843',
    status: 'active',
    issued: '2024-10-20',
    expires: '2025-10-20',
  },
  {
    id: 3,
    patient: 'Emily Rodriguez',
    patientId: 'PT-2934',
    medication: 'Sertraline',
    dosage: '50mg',
    frequency: 'Once daily',
    quantity: 30,
    refills: 3,
    prescriber: 'Dr. Emily Rodriguez',
    pharmacy: 'CVS Pharmacy #4521',
    status: 'active',
    issued: '2024-10-18',
    expires: '2025-10-18',
  },
];

const pendingPrescriptions = [
  {
    id: 4,
    patient: 'David Kim',
    patientId: 'PT-2478',
    medication: 'Amoxicillin',
    dosage: '500mg',
    frequency: 'Three times daily',
    quantity: 21,
    refills: 0,
    prescriber: 'Dr. Sarah Johnson',
    pharmacy: 'Pending selection',
    status: 'pending',
    issued: '2024-11-04',
    expires: null,
  },
  {
    id: 5,
    patient: 'Jennifer Martinez',
    patientId: 'PT-2651',
    medication: 'Prenatal Vitamins',
    dosage: '1 tablet',
    frequency: 'Once daily',
    quantity: 90,
    refills: 3,
    prescriber: 'Dr. Michael Chen',
    pharmacy: 'Pending selection',
    status: 'pending',
    issued: '2024-11-04',
    expires: null,
  },
];

const stats = [
  { label: 'Active', value: '48', icon: CheckCircle2, color: '#00BFA6' },
  { label: 'Pending', value: '12', icon: AlertCircle, color: '#F2994A' },
  { label: 'Expired', value: '5', icon: Clock, color: '#EB5757' },
  { label: 'This Month', value: '28', icon: Pill, color: '#0078B7' },
];

interface PrescriptionsPageProps {
  onNewPrescription: () => void;
  prescriptions: any[];
}

export function PrescriptionsPage({ onNewPrescription, prescriptions }: PrescriptionsPageProps) {
  const [showPharmacyModal, setShowPharmacyModal] = useState(false);
  const [connectedPharmacies, setConnectedPharmacies] = useState([
    { name: 'CVS Pharmacy', connected: true },
    { name: 'Walgreens', connected: true },
    { name: 'Rite Aid', connected: true },
  ]);

  const handlePharmacyConnect = (pharmacy: any) => {
    setConnectedPharmacies([...connectedPharmacies, { name: pharmacy.name, connected: true }]);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] border-[#00BFA6]/20">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Active
          </Badge>
        );
      case 'pending':
        return (
          <Badge className="bg-[#F2994A]/10 text-[#F2994A] border-[#F2994A]/20">
            <AlertCircle className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
      case 'expired':
        return (
          <Badge className="bg-[#EB5757]/10 text-[#EB5757] border-[#EB5757]/20">
            <Clock className="w-3 h-3 mr-1" />
            Expired
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl mb-1">Prescriptions</h1>
          <p className="text-sm text-gray-600">Manage patient prescriptions and refills</p>
        </div>
        <Button className="bg-[#0078B7] hover:bg-[#006399]" onClick={onNewPrescription}>
          <Plus className="w-4 h-4 mr-2" />
          New Prescription
        </Button>
      </div>

      {/* Info Banner about Pharmacy Integration */}
      <div className="mb-4 p-4 bg-gradient-to-r from-[#0078B7]/5 to-[#00BFA6]/5 border border-[#0078B7]/20 rounded-lg">
        <div className="flex items-start gap-3">
          <Building2 className="w-5 h-5 text-[#0078B7] mt-0.5" />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm">Pharmacy Integration Overview</p>
              <Button
                variant="ghost"
                size="sm"
                className="text-[#0078B7] h-7"
                onClick={() => setShowPharmacyModal(true)}
              >
                <Link2 className="w-3.5 h-3.5 mr-1" />
                Setup Integration
              </Button>
            </div>
            <p className="text-xs text-gray-600 mb-2">
              Connect directly to pharmacy networks for seamless e-prescribing, real-time prescription tracking, 
              and automated refill management. Supports major chains (CVS, Walgreens, Rite Aid) and independent pharmacies.
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <Badge variant="outline" className="bg-white">
                <CheckCircle2 className="w-3 h-3 mr-1 text-[#00BFA6]" />
                Direct E-prescribing
              </Badge>
              <Badge variant="outline" className="bg-white">
                <CheckCircle2 className="w-3 h-3 mr-1 text-[#00BFA6]" />
                Real-time Status
              </Badge>
              <Badge variant="outline" className="bg-white">
                <CheckCircle2 className="w-3 h-3 mr-1 text-[#00BFA6]" />
                Insurance Verification
              </Badge>
              <Badge variant="outline" className="bg-white">
                <CheckCircle2 className="w-3 h-3 mr-1 text-[#00BFA6]" />
                Auto Refill Alerts
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-xs text-gray-600">{stat.label}</p>
                <p className="text-xl">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Prescriptions List */}
        <div className="col-span-2 space-y-4">
          {/* Search and Filter */}
          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input placeholder="Search prescriptions..." className="pl-10 bg-[#F7F9FC]" />
              </div>
              <Button variant="outline" className="border-gray-200">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="active">
            <TabsList className="bg-white border border-gray-200 p-1">
              <TabsTrigger
                value="active"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Active
              </TabsTrigger>
              <TabsTrigger
                value="pending"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Pending
              </TabsTrigger>
              <TabsTrigger
                value="expired"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Expired
              </TabsTrigger>
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                All
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="mt-4">
              <Card className="bg-white border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                  {activePrescriptions.map((rx) => (
                    <div
                      key={rx.id}
                      className="p-4 hover:bg-[#F7F9FC] transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm">{rx.medication}</p>
                            <Badge variant="outline" className="text-xs bg-gray-50">
                              {rx.dosage}
                            </Badge>
                            {getStatusBadge(rx.status)}
                          </div>
                          <p className="text-xs text-gray-600">{rx.frequency}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Patient</p>
                          <div className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-gray-400" />
                            <p className="text-sm">{rx.patient}</p>
                            <Badge variant="outline" className="text-xs bg-gray-50">
                              {rx.patientId}
                            </Badge>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Pharmacy</p>
                          <div className="flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-gray-400" />
                            <p className="text-sm">{rx.pharmacy}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 p-3 bg-[#F7F9FC] rounded-lg">
                        <div>
                          <p className="text-xs text-gray-500">Quantity</p>
                          <p className="text-sm">{rx.quantity} pills</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Refills</p>
                          <p className="text-sm">{rx.refills} left</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Issued</p>
                          <p className="text-sm">{new Date(rx.issued).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Expires</p>
                          <p className="text-sm">{new Date(rx.expires).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-3">
                        <Button variant="outline" size="sm" className="flex-1 border-gray-200">
                          <Send className="w-3.5 h-3.5 mr-1.5" />
                          Send to Pharmacy
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 border-gray-200">
                          Request Refill
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="pending" className="mt-4">
              <Card className="bg-white border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                  {pendingPrescriptions.map((rx) => (
                    <div
                      key={rx.id}
                      className="p-4 hover:bg-[#F7F9FC] transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm">{rx.medication}</p>
                            <Badge variant="outline" className="text-xs bg-gray-50">
                              {rx.dosage}
                            </Badge>
                            {getStatusBadge(rx.status)}
                          </div>
                          <p className="text-xs text-gray-600">{rx.frequency}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Patient</p>
                          <div className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-gray-400" />
                            <p className="text-sm">{rx.patient}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Prescriber</p>
                          <p className="text-sm">{rx.prescriber}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1 bg-[#0078B7] hover:bg-[#006399]" size="sm">
                          <Send className="w-3.5 h-3.5 mr-1.5" />
                          Send to Pharmacy
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-200">
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="expired" className="mt-4">
              <Card className="p-8 bg-white border-gray-200 rounded-xl shadow-sm text-center">
                <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-600">5 expired prescriptions</p>
              </Card>
            </TabsContent>

            <TabsContent value="all" className="mt-4">
              <Card className="p-8 bg-white border-gray-200 rounded-xl shadow-sm text-center">
                <Pill className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-600">All prescriptions view</p>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Quick Actions & Recent Activity */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start border-gray-200">
                <Send className="w-4 h-4 mr-2" />
                Send to Pharmacy
              </Button>
              <Button variant="outline" className="w-full justify-start border-gray-200">
                <Calendar className="w-4 h-4 mr-2" />
                Refill Reminders
              </Button>
              <Button variant="outline" className="w-full justify-start border-gray-200">
                <Pill className="w-4 h-4 mr-2" />
                Drug Interactions
              </Button>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm mb-3">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { action: 'Prescription sent', patient: 'David Kim', time: '5m ago' },
                { action: 'Refill approved', patient: 'Sarah Johnson', time: '1h ago' },
                { action: 'New prescription', patient: 'Jennifer Martinez', time: '2h ago' },
              ].map((activity, idx) => (
                <div key={idx} className="p-3 bg-[#F7F9FC] rounded-lg">
                  <p className="text-sm mb-0.5">{activity.action}</p>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{activity.patient}</span>
                    <span>{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Pharmacy Connections */}
          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm">Pharmacy Partners</h3>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-[#0078B7]"
                onClick={() => setShowPharmacyModal(true)}
              >
                <Link2 className="w-3.5 h-3.5 mr-1" />
                Connect
              </Button>
            </div>
            <div className="space-y-2 mb-3">
              {connectedPharmacies.slice(0, 3).map((pharmacy, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0078B7]" />
                    <span className="text-sm">{pharmacy.name}</span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-[#00BFA6]" />
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full border-dashed border-[#0078B7] text-[#0078B7] hover:bg-[#0078B7]/5"
              onClick={() => setShowPharmacyModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Pharmacy
            </Button>
          </Card>
        </div>
      </div>

      {/* Pharmacy Connection Modal */}
      <PharmacyConnectionModal
        open={showPharmacyModal}
        onClose={() => setShowPharmacyModal(false)}
        onConnect={handlePharmacyConnect}
      />
    </div>
  );
}

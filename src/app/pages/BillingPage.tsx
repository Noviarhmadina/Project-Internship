import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import {
  CreditCard,
  Search,
  Filter,
  Plus,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Clock,
  Download,
  Send,
  XCircle,
  TrendingUp,
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const unpaidInvoices = [
  {
    id: 'INV-2847',
    patient: 'Sarah Johnson',
    patientId: 'PT-2847',
    amount: 450.0,
    service: 'Annual Physical Exam',
    date: '2024-10-28',
    dueDate: '2024-11-28',
    status: 'unpaid',
    insurance: 'Blue Cross',
  },
  {
    id: 'INV-2934',
    patient: 'Emily Rodriguez',
    patientId: 'PT-2934',
    amount: 275.5,
    service: 'Lab Tests',
    date: '2024-10-30',
    dueDate: '2024-11-30',
    status: 'unpaid',
    insurance: 'Aetna',
  },
  {
    id: 'INV-2478',
    patient: 'David Kim',
    patientId: 'PT-2478',
    amount: 325.0,
    service: 'Diabetes Consultation',
    date: '2024-11-01',
    dueDate: '2024-12-01',
    status: 'unpaid',
    insurance: 'UnitedHealth',
  },
];

const paidInvoices = [
  {
    id: 'INV-2156',
    patient: 'Michael Chen',
    patientId: 'PT-2156',
    amount: 380.0,
    service: 'Follow-up Consultation',
    date: '2024-10-15',
    paidDate: '2024-10-20',
    status: 'paid',
    insurance: 'Cigna',
  },
  {
    id: 'INV-2651',
    patient: 'Jennifer Martinez',
    patientId: 'PT-2651',
    amount: 520.0,
    service: 'Prenatal Checkup',
    date: '2024-10-10',
    paidDate: '2024-10-18',
    status: 'paid',
    insurance: 'Blue Cross',
  },
];

const overdueInvoices = [
  {
    id: 'INV-2234',
    patient: 'Robert Thompson',
    patientId: 'PT-2892',
    amount: 680.0,
    service: 'Comprehensive Physical',
    date: '2024-09-15',
    dueDate: '2024-10-15',
    status: 'overdue',
    insurance: 'Medicare',
    daysOverdue: 20,
  },
];

const getStats = (formatFn: (amount: number) => string) => [
  { label: 'Total Revenue', value: formatFn(124580), icon: DollarSign, color: '#00BFA6', change: '+12.5%' },
  { label: 'Outstanding', value: formatFn(18450), icon: AlertCircle, color: '#F2994A', change: '-8.2%' },
  { label: 'Collected', value: formatFn(106130), icon: CheckCircle2, color: '#0078B7', change: '+15.3%' },
  { label: 'Overdue', value: formatFn(3280), icon: Clock, color: '#EB5757', change: '-22.1%' },
];

const monthlyRevenue = [
  { month: 'Jun', revenue: 98500, collected: 92300 },
  { month: 'Jul', revenue: 105200, collected: 98800 },
  { month: 'Aug', revenue: 112800, collected: 105200 },
  { month: 'Sep', revenue: 108400, collected: 102100 },
  { month: 'Oct', revenue: 118900, collected: 112500 },
  { month: 'Nov', revenue: 124580, collected: 106130 },
];

const insuranceBreakdown = [
  { name: 'Blue Cross', amount: 42500 },
  { name: 'UnitedHealth', amount: 35200 },
  { name: 'Aetna', amount: 28400 },
  { name: 'Cigna', amount: 18300 },
];

interface BillingPageProps {
  onNewInvoice: () => void;
  invoices: any[];
}

export function BillingPage({ onNewInvoice, invoices }: BillingPageProps) {
  const [currency, setCurrency] = useState('USD');

  const currencySymbols: Record<string, string> = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹',
    CAD: 'C$',
    AUD: 'A$',
  };

  const formatCurrency = (amount: number) => {
    return `${currencySymbols[currency]}${amount.toFixed(2)}`;
  };

  const stats = getStats(formatCurrency);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return (
          <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] border-[#00BFA6]/20">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Paid
          </Badge>
        );
      case 'unpaid':
        return (
          <Badge className="bg-[#F2994A]/10 text-[#F2994A] border-[#F2994A]/20">
            <Clock className="w-3 h-3 mr-1" />
            Unpaid
          </Badge>
        );
      case 'overdue':
        return (
          <Badge className="bg-[#EB5757]/10 text-[#EB5757] border-[#EB5757]/20">
            <AlertCircle className="w-3 h-3 mr-1" />
            Overdue
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-5">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl mb-1">Billing & Payments</h1>
          <p className="text-sm text-gray-600">Manage invoices, payments, and financial records</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={currency} onValueChange={setCurrency}>
            <SelectTrigger className="w-32 bg-white border-gray-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="USD">USD ($)</SelectItem>
              <SelectItem value="EUR">EUR (€)</SelectItem>
              <SelectItem value="GBP">GBP (£)</SelectItem>
              <SelectItem value="INR">INR (₹)</SelectItem>
              <SelectItem value="CAD">CAD (C$)</SelectItem>
              <SelectItem value="AUD">AUD (A$)</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-[#0078B7] hover:bg-[#006399]" onClick={onNewInvoice}>
            <Plus className="w-4 h-4 mr-2" />
            Create Invoice
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-3 bg-white border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-2">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              <div className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full bg-gray-50">
                <TrendingUp className={`w-2.5 h-2.5 ${stat.change.startsWith('+') ? 'text-[#00BFA6]' : 'text-[#EB5757]'}`} />
                <span className={stat.change.startsWith('+') ? 'text-[#00BFA6]' : 'text-[#EB5757]'}>
                  {stat.change}
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-0.5">{stat.label}</p>
            <p className="text-xl">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm col-span-2">
          <h3 className="text-sm mb-4">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={270}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0078B7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0078B7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00BFA6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00BFA6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#0078B7"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
                name="Billed"
              />
              <Area
                type="monotone"
                dataKey="collected"
                stroke="#00BFA6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorCollected)"
                name="Collected"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm">
          <h3 className="text-sm mb-4">Insurance Breakdown</h3>
          <ResponsiveContainer width="100%" height={270}>
            <BarChart data={insuranceBreakdown} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={80} />
              <Tooltip />
              <Bar dataKey="amount" fill="#0078B7" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Invoices */}
        <div className="col-span-2 space-y-4">
          {/* Search and Filter */}
          <Card className="p-4 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input placeholder="Search invoices..." className="pl-10 bg-[#F7F9FC] border-gray-200" />
              </div>
              <Button variant="outline" className="border-gray-200">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="unpaid">
            <TabsList className="bg-white border border-gray-200 p-1">
              <TabsTrigger
                value="unpaid"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Unpaid
              </TabsTrigger>
              <TabsTrigger
                value="paid"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Paid
              </TabsTrigger>
              <TabsTrigger
                value="overdue"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                Overdue
              </TabsTrigger>
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-[#0078B7] data-[state=active]:text-white"
              >
                All
              </TabsTrigger>
            </TabsList>

            <TabsContent value="unpaid" className="mt-4">
              <Card className="bg-white border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                  {unpaidInvoices.map((invoice) => (
                    <div key={invoice.id} className="p-5 hover:bg-[#F7F9FC] transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm">{invoice.id}</p>
                            {getStatusBadge(invoice.status)}
                          </div>
                          <p className="text-xs text-gray-600">{invoice.patient}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg text-[#0078B7]">{formatCurrency(invoice.amount)}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 p-3 bg-gradient-to-br from-[#F7F9FC] to-white rounded-lg mb-3 border border-gray-100">
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Service</p>
                          <p className="text-xs">{invoice.service}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Date</p>
                          <p className="text-xs">{new Date(invoice.date).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Due Date</p>
                          <p className="text-xs">{new Date(invoice.dueDate).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 border-gray-200">
                          <Send className="w-3.5 h-3.5 mr-1.5" />
                          Send Reminder
                        </Button>
                        <Button
                          className="flex-1 bg-[#00BFA6] hover:bg-[#00a890]"
                          size="sm"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                          Mark as Paid
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-200">
                          <Download className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="paid" className="mt-4">
              <Card className="bg-white border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                  {paidInvoices.map((invoice) => (
                    <div key={invoice.id} className="p-5 hover:bg-[#F7F9FC] transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm">{invoice.id}</p>
                            {getStatusBadge(invoice.status)}
                          </div>
                          <p className="text-xs text-gray-600">{invoice.patient}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg text-[#00BFA6]">{formatCurrency(invoice.amount)}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 p-3 bg-gradient-to-br from-[#F7F9FC] to-white rounded-lg mb-3 border border-gray-100">
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Service</p>
                          <p className="text-xs">{invoice.service}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Billed</p>
                          <p className="text-xs">{new Date(invoice.date).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Paid</p>
                          <p className="text-xs">{new Date(invoice.paidDate).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 border-gray-200">
                          View Receipt
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-200">
                          <Download className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="overdue" className="mt-4">
              <Card className="bg-white border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100">
                  {overdueInvoices.map((invoice) => (
                    <div key={invoice.id} className="p-5 hover:bg-[#FEF2F2] transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm">{invoice.id}</p>
                            {getStatusBadge(invoice.status)}
                            <Badge className="bg-[#EB5757]/10 text-[#EB5757] border-0 text-xs">
                              {invoice.daysOverdue} days overdue
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600">{invoice.patient}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg text-[#EB5757]">{formatCurrency(invoice.amount)}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1 bg-[#EB5757] hover:bg-[#d44545]" size="sm">
                          <Send className="w-3.5 h-3.5 mr-1.5" />
                          Send Notice
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-200">
                          Contact Patient
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="all" className="mt-4">
              <Card className="p-8 bg-white border-gray-200 rounded-xl shadow-sm text-center">
                <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-600">All invoices view</p>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button className="w-full justify-start bg-[#0078B7] hover:bg-[#006399]" onClick={onNewInvoice}>
                <Plus className="w-4 h-4 mr-2" />
                Create Invoice
              </Button>
              <Button variant="outline" className="w-full justify-start border-gray-200">
                <Send className="w-4 h-4 mr-2" />
                Send Statements
              </Button>
              <Button variant="outline" className="w-full justify-start border-gray-200">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </Card>

          {/* Payment Methods */}
          <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm mb-3">Payment Methods</h3>
            <div className="space-y-2">
              {[
                { name: 'Credit Card', count: '45%', color: '#0078B7' },
                { name: 'Insurance', count: '38%', color: '#00BFA6' },
                { name: 'Cash', count: '12%', color: '#6F5AE0' },
                { name: 'Other', count: '5%', color: '#F2994A' },
              ].map((method, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: method.color }} />
                    <span className="text-sm">{method.name}</span>
                  </div>
                  <span className="text-sm">{method.count}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Payments */}
          <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm mb-3">Recent Payments</h3>
            <div className="space-y-3">
              {[
                { amount: 380.0, patient: 'Michael Chen', time: '2h ago' },
                { amount: 520.0, patient: 'Jennifer Martinez', time: '1d ago' },
                { amount: 275.5, patient: 'Emily Rodriguez', time: '2d ago' },
              ].map((payment, idx) => (
                <div key={idx} className="p-3 bg-gradient-to-br from-[#00BFA6]/10 to-[#00BFA6]/5 rounded-lg border border-[#00BFA6]/20">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm text-[#00BFA6]">{formatCurrency(payment.amount)}</p>
                    <CheckCircle2 className="w-4 h-4 text-[#00BFA6]" />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{payment.patient}</span>
                    <span>{payment.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

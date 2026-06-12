import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Search, Send, Bot, User as UserIcon, Clock, Phone, MessageSquare } from 'lucide-react';

const conversations = [
  {
    id: 1,
    patient: 'Sarah Johnson',
    type: 'chat',
    messages: [
      { id: 1, sender: 'patient', text: 'Hi, I need to reschedule my appointment for next week', time: '10:24 AM', avatar: 'SJ' },
      { id: 2, sender: 'ai', text: 'Hello Sarah! I can help you reschedule. What day and time works best for you?', time: '10:24 AM' },
      { id: 3, sender: 'patient', text: 'Would Thursday at 2pm be available?', time: '10:26 AM', avatar: 'SJ' },
      { id: 4, sender: 'ai', text: 'Let me check the schedule... Yes, Thursday, November 7th at 2:00 PM is available. Would you like me to book that for you?', time: '10:26 AM' },
      { id: 5, sender: 'patient', text: 'Yes, that would be perfect!', time: '10:27 AM', avatar: 'SJ' },
      { id: 6, sender: 'ai', text: 'Great! I\'ve rescheduled your appointment for Thursday, November 7th at 2:00 PM. You\'ll receive a confirmation email shortly.', time: '10:27 AM' },
    ],
    status: 'resolved',
    lastMessage: '2m ago',
    unread: 0,
    aiHandled: true
  },
  {
    id: 2,
    patient: 'Michael Chen',
    type: 'chat',
    messages: [
      { id: 1, sender: 'patient', text: 'I need a refill on my blood pressure medication', time: '9:15 AM', avatar: 'MC' },
      { id: 2, sender: 'ai', text: 'I can help with that. Which medication do you need refilled?', time: '9:15 AM' },
      { id: 3, sender: 'patient', text: 'Lisinopril 10mg', time: '9:16 AM', avatar: 'MC' },
      { id: 4, sender: 'ai', text: 'I see you have 2 refills remaining. I\'ve sent the refill request to your pharmacy. Is there anything else I can help with?', time: '9:16 AM' },
    ],
    status: 'resolved',
    lastMessage: '1h ago',
    unread: 0,
    aiHandled: true
  },
  {
    id: 3,
    patient: 'Emily Rodriguez',
    type: 'chat',
    messages: [
      { id: 1, sender: 'patient', text: 'I have questions about my insurance coverage', time: '8:45 AM', avatar: 'ER' },
      { id: 2, sender: 'ai', text: 'I understand you have insurance questions. Let me connect you with our billing team for detailed assistance.', time: '8:46 AM' },
      { id: 3, sender: 'staff', text: 'Hi Emily, this is Jennifer from billing. How can I help?', time: '8:50 AM', avatar: 'JB' },
      { id: 4, sender: 'patient', text: 'I received a bill for my last visit but I thought it was covered?', time: '8:52 AM', avatar: 'ER' },
    ],
    status: 'active',
    lastMessage: '2h ago',
    unread: 1,
    aiHandled: false
  },
];

export function ConversationsPage() {
  const [selectedConvo, setSelectedConvo] = useState(conversations[0]);
  const [messageInput, setMessageInput] = useState('');

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl text-[#1A1A1A] mb-2">Conversations</h1>
        <p className="text-sm text-gray-600">Monitor and manage patient conversations</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Conversation List */}
        <div className="col-span-1">
          <Card className="bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="p-4 border-b border-gray-200">
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="w-full grid grid-cols-3 bg-[#F7F9FC]">
                  <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                  <TabsTrigger value="active" className="text-xs">Active</TabsTrigger>
                  <TabsTrigger value="resolved" className="text-xs">Resolved</TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="relative mt-3">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input placeholder="Search conversations..." className="pl-10 bg-[#F7F9FC] h-9" />
              </div>
            </div>

            <div className="divide-y divide-gray-100 max-h-[calc(100vh-280px)] overflow-y-auto">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`p-4 hover:bg-[#F7F9FC] cursor-pointer transition-colors ${
                    selectedConvo.id === conv.id ? 'bg-[#F2F8FF]' : ''
                  }`}
                  onClick={() => setSelectedConvo(conv)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-[#0078B7]/10 flex items-center justify-center">
                        <span className="text-xs text-[#0078B7]">
                          {conv.patient.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm">{conv.patient}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          {conv.aiHandled ? (
                            <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] text-xs h-4 px-1.5" variant="outline">
                              <Bot className="w-3 h-3 mr-1" />
                              AI
                            </Badge>
                          ) : (
                            <Badge className="bg-[#6F5AE0]/10 text-[#6F5AE0] text-xs h-4 px-1.5" variant="outline">
                              <UserIcon className="w-3 h-3 mr-1" />
                              Staff
                            </Badge>
                          )}
                          {conv.type === 'chat' ? (
                            <MessageSquare className="w-3 h-3 text-gray-400" />
                          ) : (
                            <Phone className="w-3 h-3 text-gray-400" />
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                        <Clock className="w-3 h-3" />
                        {conv.lastMessage}
                      </span>
                      {conv.unread > 0 && (
                        <Badge className="bg-[#EB5757] text-white text-xs h-4 px-1.5">
                          {conv.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-1">
                    {conv.messages[conv.messages.length - 1].text}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Conversation Details */}
        <div className="col-span-2">
          <Card className="bg-white border-gray-200 rounded-xl shadow-sm flex flex-col h-[calc(100vh-200px)]">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0078B7]/10 flex items-center justify-center">
                    <span className="text-sm text-[#0078B7]">
                      {selectedConvo.patient.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm">{selectedConvo.patient}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge 
                        className={`text-xs h-5 ${
                          selectedConvo.status === 'active' 
                            ? 'bg-[#00BFA6]/10 text-[#00BFA6]' 
                            : 'bg-gray-100 text-gray-600'
                        }`}
                        variant="outline"
                      >
                        {selectedConvo.status}
                      </Badge>
                      {selectedConvo.aiHandled && (
                        <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] text-xs h-5" variant="outline">
                          <Bot className="w-3 h-3 mr-1" />
                          AI Handled
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">View Patient</Button>
                  {selectedConvo.status === 'active' && (
                    <Button variant="outline" size="sm" className="text-[#EB5757] border-[#EB5757] hover:bg-[#EB5757]/10">
                      Escalate
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {selectedConvo.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[70%] ${msg.sender === 'patient' ? 'flex-row-reverse' : 'flex-row'}`}>
                    {msg.sender !== 'patient' && (
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        msg.sender === 'ai' ? 'bg-[#00BFA6]/10' : 'bg-[#6F5AE0]/10'
                      }`}>
                        {msg.sender === 'ai' ? (
                          <Bot className="w-4 h-4 text-[#00BFA6]" />
                        ) : (
                          <span className="text-xs text-[#6F5AE0]">{msg.avatar}</span>
                        )}
                      </div>
                    )}
                    {msg.sender === 'patient' && msg.avatar && (
                      <div className="w-8 h-8 rounded-full bg-[#0078B7]/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-[#0078B7]">{msg.avatar}</span>
                      </div>
                    )}
                    <div>
                      <div
                        className={`rounded-lg px-4 py-2 ${
                          msg.sender === 'patient'
                            ? 'bg-[#0078B7] text-white'
                            : msg.sender === 'ai'
                            ? 'bg-[#F7F9FC] text-[#1A1A1A]'
                            : 'bg-[#6F5AE0]/10 text-[#1A1A1A]'
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                      </div>
                      <p className={`text-xs mt-1 ${
                        msg.sender === 'patient' ? 'text-right text-gray-500' : 'text-gray-500'
                      }`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            {selectedConvo.status === 'active' && (
              <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="flex-1"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        setMessageInput('');
                      }
                    }}
                  />
                  <Button className="bg-[#0078B7] hover:bg-[#006399]">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

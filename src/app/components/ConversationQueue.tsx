import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MessageSquare, Clock, User } from 'lucide-react';

const conversations = [
  {
    id: 1,
    patient: 'Sarah Johnson',
    snippet: 'Need to reschedule my appointment for next week...',
    time: '2m ago',
    status: 'active',
    unread: 2
  },
  {
    id: 2,
    patient: 'Michael Chen',
    snippet: 'Question about my prescription refill...',
    time: '15m ago',
    status: 'waiting',
    unread: 0
  },
  {
    id: 3,
    patient: 'Emily Rodriguez',
    snippet: 'Insurance coverage verification needed...',
    time: '1h ago',
    status: 'resolved',
    unread: 0
  },
  {
    id: 4,
    patient: 'David Kim',
    snippet: 'Lab results follow-up discussion...',
    time: '2h ago',
    status: 'active',
    unread: 1
  },
];

const selectedConversation = {
  patient: 'Sarah Johnson',
  messages: [
    { sender: 'patient', text: 'Hi, I need to reschedule my appointment for next week', time: '10:24 AM' },
    { sender: 'ai', text: 'I can help you with that. What day works best for you?', time: '10:24 AM' },
    { sender: 'patient', text: 'Would Thursday at 2pm be available?', time: '10:26 AM' },
    { sender: 'ai', text: 'Let me check the schedule...', time: '10:26 AM' },
  ]
};

export function ConversationQueue() {
  return (
    <Card className="bg-white border-gray-200 rounded-lg shadow-sm overflow-hidden">
      <div className="grid grid-cols-2 h-[360px]">
        {/* Conversation List */}
        <div className="border-r border-gray-200">
          <div className="p-3 border-b border-gray-200 bg-[#F7F9FC]">
            <h3 className="text-[#1A1A1A] text-sm">Conversation Queue</h3>
            <p className="text-xs text-gray-600 mt-0.5">{conversations.length} active</p>
          </div>
          <div className="overflow-y-auto h-[calc(100%-65px)]">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className="p-3 border-b border-gray-100 hover:bg-[#F7F9FC] cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#0078B7]/10 flex items-center justify-center">
                      <User className="w-3.5 h-3.5 text-[#0078B7]" />
                    </div>
                    <div>
                      <p className="text-sm">{conv.patient}</p>
                      {conv.unread > 0 && (
                        <Badge className="bg-[#EB5757] text-white text-xs h-4 px-1.5 mt-1">
                          {conv.unread} new
                        </Badge>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {conv.time}
                  </span>
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">{conv.snippet}</p>
                <Badge 
                  className={`mt-2 text-xs h-5 ${
                    conv.status === 'active' ? 'bg-[#00BFA6]/10 text-[#00BFA6]' :
                    conv.status === 'waiting' ? 'bg-[#F2994A]/10 text-[#F2994A]' :
                    'bg-gray-100 text-gray-600'
                  }`}
                  variant="outline"
                >
                  {conv.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Conversation Details */}
        <div className="flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-[#F7F9FC]">
            <h4 className="text-sm">{selectedConversation.patient}</h4>
            <p className="text-xs text-gray-600 mt-1">Active conversation</p>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {selectedConversation.messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 ${
                    msg.sender === 'patient'
                      ? 'bg-[#0078B7] text-white'
                      : 'bg-[#F7F9FC] text-[#1A1A1A]'
                  }`}
                >
                  <p className="text-xs">{msg.text}</p>
                  <p className={`text-xs mt-1 ${
                    msg.sender === 'patient' ? 'text-white/70' : 'text-gray-500'
                  }`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200 flex gap-2">
            <Button variant="outline" size="sm" className="flex-1">
              Escalate
            </Button>
            <Button size="sm" className="flex-1 bg-[#0078B7] hover:bg-[#006399]">
              Reply
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

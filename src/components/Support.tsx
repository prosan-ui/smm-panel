import React, { useState } from 'react';
import { SupportTicket } from '../types';
import { FAQ_ITEMS } from '../data/mockData';
import { HelpCircle, MessageSquare, Send, Plus, ChevronDown, CheckCircle2 } from 'lucide-react';

interface SupportProps {
  tickets: SupportTicket[];
  onCreateTicket: (subject: string, department: SupportTicket['department'], text: string) => void;
  onSendMessage: (ticketId: string, text: string) => void;
}

export const Support: React.FC<SupportProps> = ({ tickets, onCreateTicket, onSendMessage }) => {
  const [activeTab, setActiveTab] = useState<'tickets' | 'faq' | 'new'>('tickets');
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(tickets[0]?.id || null);
  
  // New ticket form
  const [subject, setSubject] = useState('');
  const [department, setDepartment] = useState<SupportTicket['department']>('Orders');
  const [messageText, setMessageText] = useState('');

  // Reply text
  const [replyText, setReplyText] = useState('');

  const activeTicket = tickets.find(t => t.id === selectedTicketId);

  const handleNewTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !messageText) return;
    onCreateTicket(subject, department, messageText);
    setSubject('');
    setMessageText('');
    setActiveTab('tickets');
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicketId || !replyText) return;
    onSendMessage(selectedTicketId, replyText);
    setReplyText('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Top Selector Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-4">
        {[
          { id: 'tickets', label: `My Tickets (${tickets.length})`, icon: MessageSquare },
          { id: 'new', label: '+ Open New Ticket', icon: Plus },
          { id: 'faq', label: 'Frequently Asked Questions', icon: HelpCircle },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'faq' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <h2 className="text-lg font-bold text-white">Knowledge Base & FAQ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQ_ITEMS.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-800/50 border border-slate-750 space-y-2">
                <h3 className="font-bold text-sm text-indigo-300">{item.q}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'new' && (
        <div className="max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <h2 className="text-base font-bold text-white">Create Support Inquiry</h2>
          <form onSubmit={handleNewTicket} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as any)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
              >
                <option value="Orders">Orders & Refills</option>
                <option value="Payments">Deposits & Bonuses</option>
                <option value="API">Wholesale API Reseller</option>
                <option value="General">General Inquiry</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Subject (Include Order ID if applicable)
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Speed up YouTube Views Order #ORD-89422"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
              >
              </input>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Detailed Explanation
              </label>
              <textarea
                rows={5}
                required
                placeholder="Please describe your request in detail..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3.5 text-xs text-white"
              />
            </div>

            <button
              type="submit"
              className="py-3 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/30"
            >
              Submit Ticket
            </button>
          </form>
        </div>
      )}

      {activeTab === 'tickets' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tickets List */}
          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pb-2">Your Tickets</h3>
            {tickets.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTicketId(t.id)}
                className={`w-full p-3.5 rounded-xl text-left border transition-all ${
                  selectedTicketId === t.id
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-slate-800/60 border-slate-750 hover:bg-slate-800 text-slate-300'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-mono text-[10px] text-indigo-400 font-bold">#{t.id}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                    t.status === 'Open' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {t.status}
                  </span>
                </div>
                <div className="font-bold text-xs truncate">{t.subject}</div>
                <div className="text-[10px] text-slate-500 mt-1">{t.updatedAt}</div>
              </button>
            ))}
          </div>

          {/* Ticket Messages View */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between min-h-[450px]">
            {activeTicket ? (
              <>
                <div className="border-b border-slate-800 pb-4 mb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] text-slate-400 font-mono">Department: {activeTicket.department}</span>
                      <h2 className="text-base font-bold text-white">{activeTicket.subject}</h2>
                    </div>
                    <span className="text-xs bg-slate-800 px-2.5 py-1 rounded-lg font-mono text-slate-300">
                      Ticket #{activeTicket.id}
                    </span>
                  </div>
                </div>

                {/* Messages stream */}
                <div className="flex-1 overflow-y-auto space-y-4 max-h-80 pr-2">
                  {activeTicket.messages.map(msg => (
                    <div
                      key={msg.id}
                      className={`p-4 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-indigo-600 text-white ml-auto rounded-tr-none'
                          : 'bg-slate-800 border border-slate-700 text-slate-200 mr-auto rounded-tl-none'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1 opacity-75 text-[10px] font-mono">
                        <span className="font-bold uppercase">{msg.sender === 'user' ? 'You' : 'ApexSMM Support Team'}</span>
                        <span>{msg.createdAt}</span>
                      </div>
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>
                  ))}
                </div>

                {/* Reply Form */}
                <form onSubmit={handleSendReply} className="pt-4 border-t border-slate-800 flex gap-2 mt-4">
                  <input
                    type="text"
                    required
                    placeholder="Type your response..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center space-x-1 shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-500 text-xs">
                Select a ticket on the left to inspect conversation history.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

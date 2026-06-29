/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { NewOrder } from './components/NewOrder';
import { AIBooster } from './components/AIBooster';
import { ServicesCatalog } from './components/ServicesCatalog';
import { OrdersHistory } from './components/OrdersHistory';
import { MassOrder } from './components/MassOrder';
import { AddFunds } from './components/AddFunds';
import { ApiDocs } from './components/ApiDocs';
import { Support } from './components/Support';

import { SMMService, Order, Transaction, SupportTicket } from './types';
import { INITIAL_SERVICES, INITIAL_ORDERS, INITIAL_TRANSACTIONS, INITIAL_TICKETS } from './data/mockData';

export default function App() {
  const [balance, setBalance] = useState<number>(145.50);
  const [activeTab, setActiveTab] = useState<string>('new_order');
  const [services] = useState<SMMService[]>(INITIAL_SERVICES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [prefillOrder, setPrefillOrder] = useState<{ serviceId: number; quantity?: number; link?: string } | null>(null);
  const [favorites, setFavorites] = useState<number[]>([101, 201]);

  const handleToggleFavorite = (serviceId: number) => {
    setFavorites(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId) 
        : [...prev, serviceId]
    );
  };

  // Place a single instant order
  const handlePlaceOrder = ({ serviceId, link, quantity }: { serviceId: number; link: string; quantity: number }) => {
    const srv = services.find(s => s.id === serviceId);
    if (!srv) return;
    const charge = (quantity / 1000) * srv.ratePer1k;

    const newOrd: Order = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      serviceId,
      serviceName: srv.name,
      platform: srv.platform,
      link,
      quantity,
      charge,
      startCount: Math.floor(100 + Math.random() * 2000),
      remains: quantity,
      status: 'Processing',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };

    setOrders([newOrd, ...orders]);
    setBalance(prev => Math.max(0, prev - charge));

    const newTxn: Transaction = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Order Deduction',
      amount: -charge,
      method: `Order #${newOrd.id}`,
      status: 'Completed',
      createdAt: newOrd.createdAt,
    };
    setTransactions([newTxn, ...transactions]);
  };

  // Place bulk mass orders
  const handlePlaceMassOrder = (count: number, totalCost: number) => {
    const newOrd: Order = {
      id: `ORD-BULK-${Math.floor(1000 + Math.random() * 9000)}`,
      serviceId: 101,
      serviceName: `Mass Bulk Order Batch (${count} Links)`,
      platform: 'instagram',
      link: 'Multiple Bulk Targets',
      quantity: count * 1000,
      charge: totalCost,
      startCount: 0,
      remains: count * 1000,
      status: 'Processing',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setOrders([newOrd, ...orders]);
    setBalance(prev => Math.max(0, prev - totalCost));
  };

  // AI Booster Cart apply
  const handleApplyAIPlan = (recommendedList: { serviceName: string; quantity: number }[]) => {
    let totalEstimated = 0;
    recommendedList.forEach(item => {
      const srv = services.find(s => s.name.toLowerCase().includes(item.serviceName.toLowerCase())) || services[0];
      const charge = (item.quantity / 1000) * srv.ratePer1k;
      totalEstimated += charge;
      
      const newOrd: Order = {
        id: `ORD-AI-${Math.floor(1000 + Math.random() * 9000)}`,
        serviceId: srv.id,
        serviceName: `[AI Booster] ${srv.name}`,
        platform: srv.platform,
        link: 'https://social_target.link/ai_optimized',
        quantity: item.quantity,
        charge,
        startCount: 420,
        remains: item.quantity,
        status: 'In Progress',
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      };
      setOrders(prev => [newOrd, ...prev]);
    });

    setBalance(prev => Math.max(0, prev - totalEstimated));
    setActiveTab('orders');
  };

  // Add account funds
  const handleAddFunds = (amount: number, method: string) => {
    setBalance(prev => prev + amount);
    const newTxn: Transaction = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      type: 'Deposit',
      amount,
      method,
      status: 'Completed',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setTransactions([newTxn, ...transactions]);
  };

  // Support ticket actions
  const handleCreateTicket = (subject: string, department: SupportTicket['department'], text: string) => {
    const newTkt: SupportTicket = {
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      subject,
      department,
      status: 'Open',
      updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'user',
          text,
          createdAt: new Date().toISOString().slice(11, 16),
        }
      ]
    };
    setTickets([newTkt, ...tickets]);
  };

  const handleSendTicketReply = (ticketId: string, text: string) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: 'Open',
          updatedAt: 'Just now',
          messages: [
            ...t.messages,
            {
              id: `msg-${Date.now()}`,
              sender: 'user',
              text,
              createdAt: 'Just now',
            }
          ]
        };
      }
      return t;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Universal Top Header */}
      <Header balance={balance} onNavigate={setActiveTab} activeTab={activeTab} />

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row w-full max-w-[1600px] mx-auto overflow-hidden">
        {/* Navigation Sidebar */}
        <Sidebar activeTab={activeTab} onNavigate={setActiveTab} />

        {/* Dynamic View Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-h-[calc(100vh-65px)] bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
          {activeTab === 'new_order' && (
            <NewOrder 
              services={services} 
              onPlaceOrder={handlePlaceOrder} 
              balance={balance}
              prefillOrder={prefillOrder}
              onClearPrefill={() => setPrefillOrder(null)}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'ai_booster' && (
            <AIBooster onApplyPlan={handleApplyAIPlan} balance={balance} />
          )}

          {activeTab === 'services' && (
            <ServicesCatalog 
              services={services} 
              onSelectService={(srvId) => {
                setPrefillOrder({ serviceId: srvId });
                setActiveTab('new_order');
              }}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersHistory 
              orders={orders}
              onReorder={(ord) => {
                setPrefillOrder({ serviceId: ord.serviceId, quantity: ord.quantity, link: ord.link });
                setActiveTab('new_order');
              }}
            />
          )}

          {activeTab === 'mass_order' && (
            <MassOrder onPlaceMassOrder={handlePlaceMassOrder} balance={balance} />
          )}

          {activeTab === 'add_funds' && (
            <AddFunds onAddFunds={handleAddFunds} />
          )}

          {activeTab === 'api' && (
            <ApiDocs />
          )}

          {activeTab === 'support' && (
            <Support 
              tickets={tickets} 
              onCreateTicket={handleCreateTicket} 
              onSendMessage={handleSendTicketReply} 
            />
          )}
        </main>
      </div>
    </div>
  );
}

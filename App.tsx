
import React, { useState, useEffect } from 'react';
import { View, Customer, Sale } from './types';
import Dashboard from './components/Dashboard';
import CustomerList from './components/CustomerList';
import SalesManager from './components/SalesManager';
import Agenda from './components/Agenda';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCustomers = localStorage.getItem('modagestao_customers');
    const savedSales = localStorage.getItem('modagestao_sales');
    if (savedCustomers) setCustomers(JSON.parse(savedCustomers));
    if (savedSales) setSales(JSON.parse(savedSales));
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    localStorage.setItem('modagestao_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('modagestao_sales', JSON.stringify(sales));
  }, [sales]);

  const addCustomer = (data: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCustomer: Customer = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    setCustomers(prev => [newCustomer, ...prev]);
  };

  const deleteCustomer = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente? Isso não removerá as vendas, mas elas ficarão órfãs.')) {
      setCustomers(prev => prev.filter(c => c.id !== id));
    }
  };

  const addSale = (saleData: Omit<Sale, 'id'>) => {
    const newSale: Sale = {
      ...saleData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setSales(prev => [newSale, ...prev]);
  };

  const updateSale = (updatedSale: Sale) => {
    setSales(prev => prev.map(s => s.id === updatedSale.id ? updatedSale : s));
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 bg-indigo-900 text-white flex flex-col p-6 sticky top-0 md:h-screen z-10">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-indigo-500 p-2 rounded-lg shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight">ModaGestão</h1>
        </div>

        <div className="space-y-2 flex-1">
          <button 
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeView === 'dashboard' ? 'bg-indigo-800 text-white shadow-inner' : 'text-indigo-300 hover:bg-indigo-800/50'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            Dashboard
          </button>
          <button 
            onClick={() => setActiveView('agenda')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeView === 'agenda' ? 'bg-indigo-800 text-white shadow-inner' : 'text-indigo-300 hover:bg-indigo-800/50'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            Agenda Mensal
          </button>
          <button 
            onClick={() => setActiveView('sales')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeView === 'sales' ? 'bg-indigo-800 text-white shadow-inner' : 'text-indigo-300 hover:bg-indigo-800/50'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Vendas a Prazo
          </button>
          <button 
            onClick={() => setActiveView('customers')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeView === 'customers' ? 'bg-indigo-800 text-white shadow-inner' : 'text-indigo-300 hover:bg-indigo-800/50'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            Clientes
          </button>
        </div>

        <div className="mt-auto pt-6 border-t border-indigo-800">
          <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Powered by Gemini 3</p>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 max-w-7xl mx-auto w-full overflow-y-auto">
        {activeView === 'dashboard' && <Dashboard sales={sales} customers={customers} />}
        {activeView === 'agenda' && <Agenda sales={sales} customers={customers} />}
        {activeView === 'customers' && <CustomerList customers={customers} sales={sales} onAdd={addCustomer} onDelete={deleteCustomer} />}
        {activeView === 'sales' && <SalesManager sales={sales} customers={customers} onAddSale={addSale} onUpdateSale={updateSale} />}
      </main>
    </div>
  );
};

export default App;

import React from 'react';
import Summary from './components/Summary';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';

function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-sky-500/30">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-white">SPEND<span className="text-sky-500">WISE</span></h1>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mt-1">Smart Finance Tracker</p>
          </div>
          <div className="hidden md:block text-right">
             <p className="text-slate-400 text-sm font-bold">{new Date().toLocaleDateString('uz-UZ')}</p>
          </div>
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <Summary />
            <TransactionList />
          </div>
          <div className="lg:col-span-5 sticky top-12">
            <AddTransaction />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
import React, { useContext } from 'react';
import { GlobalContext } from '../context/ExpenseContext';
import { Trash2, History } from 'lucide-react';

const TransactionList = () => {
  const { transactions, deleteTransaction } = useContext(GlobalContext);

  return (
    <div className="mt-8">
      <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-4">Oxirgi amallar</h3>
      <div className="space-y-3">
        {transactions.map(t => (
          <div key={t.id} className="group flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 rounded-2xl">
            <div className="flex flex-col">
              <span className="text-slate-200 font-medium">{t.text}</span>
              {/* Sanani ko'rsatish qismi */}
              <span className="text-slate-500 text-[10px] uppercase mt-1 italic">
                {t.date || 'Sana ko\'rsatilmagan'}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className={`font-bold ${t.amount < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}
              </span>
              <button onClick={() => deleteTransaction(t.id)} className="text-slate-600 hover:text-rose-500 transition-all">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
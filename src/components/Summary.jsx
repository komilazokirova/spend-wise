import React, { useContext } from 'react';
import { GlobalContext } from '../context/ExpenseContext';

const Summary = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

// DAROMADNI HISOBLASH
const income = amounts
  .filter(item => item > 0) // FAQAT musbat sonlarni oladi
  .reduce((acc, item) => (acc + item), 0) // Ularni qo'shadi
  .toFixed(2);

// XARAJATNI HISOBLASH
const expense = (
  amounts
    .filter(item => item < 0) // FAQAT manfiy sonlarni oladi
    .reduce((acc, item) => (acc + item), 0) * -1 // Qo'shib, keyin -1 ga ko'paytirib musbat qiladi
).toFixed(2);

  return (
    <div className="w-full mb-8">
      <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-700/50 backdrop-blur-xl text-center mb-6">
        <h4 className="text-slate-400 text-xs uppercase tracking-[0.2em] mb-1">Umumiy Balans</h4>
        <h1 className={`text-5xl font-black ${total >= 0 ? 'text-white' : 'text-rose-500'}`}>
          ${total}
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-500/10 p-5 rounded-2xl border border-emerald-500/20">
          <p className="text-emerald-500/70 text-xs uppercase font-bold">Daromad</p>
          <p className="text-emerald-400 text-2xl font-black mt-1">+${income}</p>
        </div>
        <div className="bg-rose-500/10 p-5 rounded-2xl border border-rose-500/20">
          <p className="text-rose-500/70 text-xs uppercase font-bold">Xarajat</p>
          <p className="text-rose-400 text-2xl font-black mt-1">-${expense}</p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
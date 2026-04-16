import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/ExpenseContext';
import { PlusCircle } from 'lucide-react';

const AddTransaction = () => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const { addTransaction } = useContext(GlobalContext);

const onSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
      // Hozirgi sanani saqlaymiz
      date: new Date().toLocaleString('uz-UZ', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    addTransaction(newTransaction);
    setText('');
    setAmount('');
  };

  return (
    <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 shadow-2xl">
      <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
        <PlusCircle className="text-sky-500" size={20} /> Yangi Amal
      </h3>
      <form onSubmit={onSubmit} className="space-y-4">
        <input 
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="Nomi (masalan: Maosh)" 
          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-sky-500/50 outline-none transition-all"
        />
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          placeholder="Summa (Xarajat bo'lsa '-' qo'ying)" 
          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-sky-500/50 outline-none transition-all"
        />
        <button className="w-full bg-sky-500 hover:bg-sky-400 text-slate-900 font-black py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-sky-500/20">
          QO'SHISH
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
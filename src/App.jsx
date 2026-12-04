import { useState } from 'react';
import TransactionTable from './components/TransactionTable';
import AddTransactionForm from './components/AddTransactionForm';

const initialTransactions = [
  { id: 1, date: '۱۴۰۴/۰۶/۳۱', description: 'قسط آخر پروژه کاریار', amount: 3100000, type: 'income' },
  { id: 2, date: '۱۴۰۴/۰۶/۲۷', description: 'خرید لباس', amount: 1230000, type: 'expense' },
  { id: 3, date: '۱۴۰۴/۰۶/۲۵', description: 'سود سپرده', amount: 17000, type: 'income' },
  { id: 4, date: '۱۴۰۴/۰۶/۲۰', description: 'غذا', amount: 440000, type: 'expense' },
  { id: 5, date: '۱۴۰۴/۰۶/۱۴', description: 'سوپرمارکت', amount: 562200, type: 'expense' },
  { id: 6, date: '۱۴۰۴/۰۶/۰۶', description: 'پارکینگ', amount: 136000, type: 'expense' },
  { id: 7, date: '۱۴۰۴/۰۶/۰۴', description: 'شارژ ایرانسل', amount: 55000, type: 'expense' },
  { id: 8, date: '۱۴۰۴/۰۶/۰۱', description: 'کادو تولد', amount: 5000000, type: 'income' },
  { id: 9, date: '۱۴۰۴/۰۵/۲۵', description: 'دندان‌پزشکی', amount: 9800000, type: 'expense' },
  { id: 10, date: '۱۴۰۴/۰۵/۲۰', description: 'غذا', amount: 250000, type: 'expense' },
  { id: 11, date: '۱۴۰۴/۰۵/۱۷', description: 'سوپرمارکت', amount: 758000, type: 'expense' },
  { id: 12, date: '۱۴۰۴/۰۵/۱۷', description: 'غذا', amount: 110000, type: 'expense' },
  { id: 13, date: '۱۴۰۴/۰۵/۱۶', description: 'قسط سوم پروژه کاریار', amount: 3100000, type: 'income' },
];

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleAddTransaction(newTransaction) {
    setTransactions([newTransaction, ...transactions]);
    setIsModalOpen(false);
  }

  return (
    <>
      <TransactionTable
        transactions={transactions}
        onAddClick={() => setIsModalOpen(true)}
      />

      {isModalOpen && (
        <div className="overlay">
          <div className="modal">
            <AddTransactionForm
              onSubmit={handleAddTransaction}
              onCancel={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
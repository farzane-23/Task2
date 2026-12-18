import { useState, useEffect } from 'react';
import TransactionTable from '../components/TransactionTable';
import AddTransactionForm from '../components/AddTransactionForm';
import styles from './TransactionsPage.module.css';

const STORAGE_KEY = 'expenseTrackerData';

function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function TransactionsPage() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  function handleAddTransaction(newTransaction) {
    setTransactions([newTransaction, ...transactions]);
    setIsModalOpen(false);
  }

  function handleDeleteTransaction(id) {
    setTransactions(transactions.filter((t) => t.id !== id));
  }

  return (
    <>
      <TransactionTable
        transactions={transactions}
        onAddClick={() => setIsModalOpen(true)}
        onDelete={handleDeleteTransaction}
      />
      {isModalOpen && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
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

export default TransactionsPage;

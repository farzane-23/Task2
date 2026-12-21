import { useState } from 'react';
import TransactionTable from '../../components/TransactionTable/TransactionTable';
import AddTransactionForm from '../../components/AddTransactionForm/AddTransactionForm';
import styles from './TransactionsPage.module.css';

function TransactionsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <TransactionTable onAddClick={() => setIsModalOpen(true)} />
      {isModalOpen && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <AddTransactionForm onClose={() => setIsModalOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

export default TransactionsPage;

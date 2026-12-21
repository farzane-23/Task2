import { useEffect, useReducer } from 'react';
import { TransactionContext } from './TransactionContext';
import {
  STORAGE_KEY,
  loadTransactions,
  transactionReducer,
} from './transactionReducer';

function TransactionProvider({ children }) {
  const [state, dispatch] = useReducer(
    transactionReducer,
    [],
    loadTransactions,
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <TransactionContext.Provider value={{ state, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
}

export default TransactionProvider;

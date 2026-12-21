export const STORAGE_KEY = 'expenseTrackerData';

export function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function transactionReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return [action.payload, ...state];
    case 'DELETE_TRANSACTION':
      return state.filter((t) => t.id !== action.payload);
    case 'EDIT_TRANSACTION':
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload } : t,
      );
    default:
      return state;
  }
}

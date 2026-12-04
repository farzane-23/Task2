function TransactionTable({ transactions, onAddClick }) {
  if (transactions.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h2>تراکنش‌ها لیست</h2>
          <button className="add-btn" onClick={onAddClick}>
            + افزودن تراکنش
          </button>
        </div>
        <p className="empty">شما هنوز تراکنشی وارد نکرده‌اید</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2>تراکنش‌ها</h2>
        <button className="add-btn" onClick={onAddClick}>
          + افزودن تراکنش
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>تاریخ</th>
            <th>درآمد (تومان)</th>
            <th>هزینه (تومان)</th>
            <th>شرح</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td className="income" dir="ltr">
                {t.type === 'income' ? '+' + t.amount.toLocaleString('fa-IR') : ''}
              </td>
              <td className="expense" dir="ltr">
                {t.type === 'expense' ? '-' + t.amount.toLocaleString('fa-IR') : ''}
              </td>
              <td>{t.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
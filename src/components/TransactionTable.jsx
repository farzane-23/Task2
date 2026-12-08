import plusIcon from '../icons/plusIcon.svg';
import alertIcon from '../icons/alert-circle.svg';
import trashIcon from '../icons/trash.svg';
import './TransactionTable.css';

function TransactionTable({ transactions, onAddClick, onDelete }) {
  const header = (
    <div className="card-header">
      <h2>تراکنش‌ها</h2>
      <button className="add-btn" onClick={onAddClick}>
        <img src={plusIcon} alt="" width="24" height="24" />
        افزودن تراکنش
      </button>
    </div>
  );

  if (transactions.length === 0) {
    return (
      <div className="card">
        {header}
        <div className="empty">
          <img src={alertIcon} alt="" width="24" height="24" />
          <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      {header}
      <table>
        <thead>
          <tr>
            <th>تاریخ</th>
            <th>درآمد (تومان)</th>
            <th>هزینه (تومان)</th>
            <th>شرح</th>
            <th></th>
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
              <td>
                <button className="delete-btn" onClick={() => onDelete(t.id)}>
                  <img src={trashIcon} alt="حذف" width="24" height="24" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
import { useContext } from 'react';
import { TransactionContext } from '../../context/TransactionContext';
import plusIcon from '../../icons/plusIcon.svg';
import plusMobileIcon from '../../icons/plusIcon-mobile.svg';
import alertIcon from '../../icons/alert-circle.svg';
import alertMobileIcon from '../../icons/alert-circle-mobile.svg';
import trashIcon from '../../icons/trash.svg';
import trashMobileIcon from '../../icons/trash-mobile.svg';
import styles from './TransactionTable.module.css';

function TransactionTable({ onAddClick }) {
  const { state: transactions, dispatch } = useContext(TransactionContext);

  const header = (
    <div className={styles.cardHeader}>
      <h2 className={styles.title}>تراکنش‌ها</h2>
      <button className={styles.addBtn} onClick={onAddClick}>
        <picture>
          <source media="(max-width: 600px)" srcSet={plusMobileIcon} />
          <img src={plusIcon} alt="" width="24" height="24" />
        </picture>
        افزودن تراکنش
      </button>
    </div>
  );

  if (transactions.length === 0) {
    return (
      <div className={`${styles.card} ${styles.cardEmpty}`}>
        {header}
        <div className={styles.empty}>
          <picture>
            <source media="(max-width: 600px)" srcSet={alertMobileIcon} />
            <img src={alertIcon} alt="" width="24" height="24" />
          </picture>
          <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      {header}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <colgroup>
            <col className={styles.colDate} />
            <col className={styles.colIncome} />
            <col className={styles.colExpense} />
            <col className={styles.colDesc} />
            <col className={styles.colAction} />
          </colgroup>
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
                <td className={styles.cellDate}>{t.date}</td>
                <td className={`${styles.amount} ${styles.income}`} dir="ltr">
                  {t.type === 'income'
                    ? '+' + t.amount.toLocaleString('fa-IR')
                    : ''}
                </td>
                <td className={`${styles.amount} ${styles.expense}`} dir="ltr">
                  {t.type === 'expense'
                    ? '-' + t.amount.toLocaleString('fa-IR')
                    : ''}
                </td>
                <td className={styles.cellDesc}>{t.description}</td>
                <td className={styles.cellAction}>
                  <button
                    className={styles.deleteBtn}
                    onClick={() =>
                      dispatch({ type: 'DELETE_TRANSACTION', payload: t.id })
                    }
                  >
                    <picture>
                      <source
                        media="(max-width: 600px)"
                        srcSet={trashMobileIcon}
                      />
                      <img src={trashIcon} alt="حذف" width="24" height="24" />
                    </picture>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;

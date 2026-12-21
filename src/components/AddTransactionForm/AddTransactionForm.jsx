import { useContext, useState } from 'react';
import { TransactionContext } from '../../context/TransactionContext';
import closeIcon from '../../icons/close.svg';
import calendarIcon from '../../icons/calendar.svg';
import calendarMobileIcon from '../../icons/calendar-mobile.svg';
import styles from './AddTransactionForm.module.css';

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

function toEnglishDigits(text) {
  return text.replace(/[۰-۹]/g, (digit) => PERSIAN_DIGITS.indexOf(digit));
}

function toPersianDigits(text) {
  return text.replace(/\d/g, (digit) => PERSIAN_DIGITS[digit]);
}

function validateDate(value) {
  const match = toEnglishDigits(value.trim()).match(
    /^(\d{4})\/(\d{2})\/(\d{2})$/,
  );
  if (!match) return 'تاریخ را به شکل ۱۴۰۴/۰۶/۳۱ وارد کنید';

  const [year, month, day] = match.slice(1).map(Number);
  const maxDay = month <= 6 ? 31 : 30;
  if (
    year < 1300 ||
    year > 1500 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > maxDay
  ) {
    return 'تاریخ واردشده معتبر نیست';
  }
  return '';
}

function validateAmount(value) {
  const number = Number(value);
  if (value === '' || !Number.isInteger(number) || number < 1) {
    return 'مبلغ باید یک عدد صحیح و بزرگ‌تر از صفر باشد';
  }
  return '';
}

function validateDescription(value) {
  const text = value.trim();
  const letters = text.match(/\p{L}/gu) ?? [];
  if (letters.length < 2) return 'شرح باید حداقل ۲ حرف باشد';
  if (text.length > 60) return 'شرح نباید بیشتر از ۶۰ حرف باشد';
  return '';
}

const validators = {
  date: validateDate,
  amount: validateAmount,
  description: validateDescription,
};

function AddTransactionForm({ onClose }) {
  const { dispatch } = useContext(TransactionContext);

  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  function clearError(field) {
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function handleBlur(field, value) {
    setErrors((prev) => ({ ...prev, [field]: validators[field](value) }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const values = { date, amount, description };
    const invalidField = Object.keys(validators).find((field) =>
      validators[field](values[field]),
    );

    if (invalidField) {
      setErrors({
        [invalidField]: validators[invalidField](values[invalidField]),
      });
      return;
    }

    setErrors({});
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: {
        id: Date.now(),
        date: toPersianDigits(toEnglishDigits(date.trim())),
        amount: Number(amount),
        type,
        description: description.trim(),
      },
    });
    onClose();
  }

  return (
    <form className={styles.addForm} onSubmit={handleSubmit} noValidate>
      <button type="button" className={styles.closeBtn} onClick={onClose}>
        <img src={closeIcon} alt="بستن" width="13" height="13" />
      </button>

      <h3 className={styles.title}>افزودن تراکنش</h3>

      <div className={styles.formFields}>
        <label className={styles.field}>
          <span className={styles.label}>تاریخ</span>
          <div className={styles.inputWrap}>
            <input
              type="text"
              className={errors.date ? styles.invalid : ''}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                clearError('date');
              }}
              onBlur={() => handleBlur('date', date)}
            />
            <picture>
              <source media="(max-width: 600px)" srcSet={calendarMobileIcon} />
              <img src={calendarIcon} alt="" width="24" height="24" />
            </picture>
            {errors.date && <p className={styles.errorText}>{errors.date}</p>}
          </div>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>مبلغ (تومان)</span>
          <div className={styles.inputWrap}>
            <input
              type="number"
              min="1"
              step="1"
              className={errors.amount ? styles.invalid : ''}
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                clearError('amount');
              }}
              onBlur={() => handleBlur('amount', amount)}
            />
            {errors.amount && (
              <p className={styles.errorText}>{errors.amount}</p>
            )}
          </div>
        </label>

        <div className={`${styles.field} ${styles.radioField}`}>
          <span className={styles.label}>نوع تراکنش</span>
          <div className={styles.radioGroup}>
            <label>
              <input
                type="radio"
                name="type"
                value="income"
                checked={type === 'income'}
                onChange={(e) => setType(e.target.value)}
              />
              درآمد
            </label>
            <label>
              <input
                type="radio"
                name="type"
                value="expense"
                checked={type === 'expense'}
                onChange={(e) => setType(e.target.value)}
              />
              هزینه
            </label>
          </div>
        </div>

        <label className={styles.field}>
          <span className={styles.label}>شرح</span>
          <div className={styles.inputWrap}>
            <input
              type="text"
              className={errors.description ? styles.invalid : ''}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                clearError('description');
              }}
              onBlur={() => handleBlur('description', description)}
            />
            {errors.description && (
              <p className={styles.errorText}>{errors.description}</p>
            )}
          </div>
        </label>
      </div>

      <div className={styles.formActions}>
        <button type="button" className={styles.cancelBtn} onClick={onClose}>
          انصراف
        </button>
        <button type="submit" className={styles.submitBtn}>
          ثبت
        </button>
      </div>
    </form>
  );
}

export default AddTransactionForm;

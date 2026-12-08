import 'vazirmatn/Vazirmatn-font-face.css';
import { useState } from 'react';
import closeIcon from '../icons/close.svg';
import calendarIcon from '../icons/calendar.svg';
import './AddTransactionForm.css';

function AddTransactionForm({ onSubmit, onCancel }) {
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income');
  const [description, setDescription] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      id: Date.now(),
      date,
      amount: Number(amount),
      type,
      description,
    });
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <button type="button" className="close-btn" onClick={onCancel}>
        <img src={closeIcon} alt="بستن" width="24" height="24" />
      </button>

      <h3>افزودن تراکنش</h3>

      <div className="form-fields">
        <label className="field">
          <span>تاریخ</span>
          <div className="input-wrap">
            <input
              type="text"
              placeholder="۱۴۰۴/۰۶/۳۱"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <img src={calendarIcon} alt="" width="24" height="24" />
          </div>
        </label>

        <label className="field">
          <span>مبلغ (تومان)</span>
          <div className="input-wrap">
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
        </label>

        <div className="field radio-field">
          <span>نوع تراکنش</span>
          <div className="radio-group">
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

        <label className="field">
          <span>شرح</span>
          <div className="input-wrap">
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
        </label>
      </div>

      <div className="form-actions">
  <button type="button" className="cancel-btn" onClick={onCancel}>
    انصراف
  </button>
  <button type="submit" className="submit-btn">
  ثبت
</button>
</div>
    </form>
  );
}

export default AddTransactionForm;
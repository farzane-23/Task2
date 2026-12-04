import { useState } from 'react';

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
    <form onSubmit={handleSubmit}>
      <button type="button" className="close-btn" onClick={onCancel}>
        ✕
      </button>

      <h3>افزودن تراکنش</h3>

      <label>
        <span>تاریخ</span>
        <input
          type="text"
          placeholder="۱۴۰۴/۰۶/۳۱"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </label>

      <label>
        <span>مبلغ (تومان)</span>
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </label>

      <div className="field-row">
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

      <label>
        <span>شرح</span>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="add-btn">
          ثبت
        </button>
        <button type="button" className="cancel-btn" onClick={onCancel}>
          انصراف
        </button>
      </div>
    </form>
  );
}

export default AddTransactionForm;
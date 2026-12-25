import { useContext, useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TransactionContext } from '../../context/TransactionContext';
import coinsIcon from '../../icons/coins.svg';
import walletIcon from '../../icons/wallet.svg';
import scaleIcon from '../../icons/scale.svg';
import lightbulbIcon from '../../icons/lightbulb.svg';
import styles from './DashboardPage.module.css';

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const MONTH_NAMES = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];
const INCOME_COLOR = '#7aa7e8';
const EXPENSE_COLOR = '#b48be6';

function toEnglishDigits(text) {
  return text.replace(/[۰-۹]/g, (digit) => PERSIAN_DIGITS.indexOf(digit));
}

function formatAmount(number) {
  return number.toLocaleString('fa-IR');
}

function DashboardPage() {
  const { state: transactions } = useContext(TransactionContext);

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const monthly = useMemo(() => {
    const months = {};
    transactions.forEach((t) => {
      const [year, month] = toEnglishDigits(t.date).split('/').map(Number);
      const key = year * 100 + month;
      if (!months[key]) {
        const yearText = year.toLocaleString('fa-IR', { useGrouping: false });
        months[key] = {
          key,
          name: `${MONTH_NAMES[month - 1]} ${yearText}`,
          income: 0,
          expense: 0,
        };
      }
      months[key][t.type] += t.amount;
    });
    return Object.values(months).sort((a, b) => a.key - b.key);
  }, [transactions]);

  const pieData = [
    { name: 'درآمد', value: totals.income, color: INCOME_COLOR },
    { name: 'هزینه', value: totals.expense, color: EXPENSE_COLOR },
  ];

  const incomeShare = Math.round(
    (totals.income / (totals.income + totals.expense)) * 100,
  );

  const summaryCards = [
    {
      id: 'income',
      label: 'مجموع درآمد (تومان)',
      value: totals.income,
      icon: coinsIcon,
      cardClass: styles.cardIncome,
      valueClass: styles.income,
    },
    {
      id: 'expense',
      label: 'مجموع هزینه (تومان)',
      value: totals.expense,
      icon: walletIcon,
      cardClass: styles.cardExpense,
      valueClass: styles.expense,
    },
    {
      id: 'balance',
      label: 'تراز (تومان)',
      value: totals.balance,
      icon: scaleIcon,
      cardClass: styles.cardBalance,
      valueClass: styles.balance,
    },
  ];

  const tip = {
    title: 'وضعیت مالی شما مثبت است.',
    text: 'درآمد شما از هزینه‌هایتان بیشتر است؛ همین روند را ادامه دهید.',
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>داشبورد</h2>
        <p className={styles.subtitle}>نمای کلی وضعیت مالی شما</p>
      </div>

      {transactions.length === 0 ? (
        <p className={styles.empty}>هنوز تراکنشی ثبت نشده است</p>
      ) : (
        <>
          <div className={styles.summary}>
            {summaryCards.map((item) => (
              <div
                key={item.id}
                className={`${styles.summaryCard} ${item.cardClass}`}
              >
                <div className={styles.summaryText}>
                  <span className={styles.summaryLabel}>{item.label}</span>
                  <span className={`${styles.summaryValue} ${item.valueClass}`}>
                    {formatAmount(item.value)}
                  </span>
                </div>
                <span className={styles.iconCircle}>
                  <img src={item.icon} alt="" width="32" height="32" />
                </span>
              </div>
            ))}
          </div>

          <div className={styles.charts}>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>سهم درآمد و هزینه</h3>
              <div className={styles.donutBox}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={90}
                      stroke="none"
                    >
                      {pieData.map((item) => (
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatAmount(value)} />
                  </PieChart>
                </ResponsiveContainer>
                <div className={styles.donutCenter}>
                  <span className={styles.donutPercent}>
                    {incomeShare.toLocaleString('fa-IR')}٪
                  </span>
                  <span className={styles.donutLabel}>سهم درآمد</span>
                </div>
              </div>
              <div className={styles.legend}>
                <span className={styles.legendItem}>
                  <span
                    className={styles.dot}
                    style={{ background: INCOME_COLOR }}
                  />
                  درآمد
                </span>
                <span className={styles.legendItem}>
                  <span
                    className={styles.dot}
                    style={{ background: EXPENSE_COLOR }}
                  />
                  هزینه
                </span>
              </div>
            </div>

            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>درآمد و هزینه‌ی ماهانه</h3>
              <div className={styles.chartBox}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthly}
                    margin={{ top: 20 }}
                    barGap={2}
                    barCategoryGap="15%"
                  >
                    <defs>
                      <linearGradient
                        id="incomeGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#a6c8f2" />
                        <stop offset="100%" stopColor="#6f98dc" />
                      </linearGradient>
                      <linearGradient
                        id="expenseGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#d3b6f3" />
                        <stop offset="100%" stopColor="#a47fe0" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis
                      width={90}
                      tick={{ fontSize: 11 }}
                      tickFormatter={formatAmount}
                    />
                    <Tooltip formatter={(value) => formatAmount(value)} />
                    <Legend />
                    <Bar
                      dataKey="income"
                      name="درآمد"
                      fill="url(#incomeGradient)"
                      radius={[6, 6, 0, 0]}
                    >
                      <LabelList
                        dataKey="income"
                        position="top"
                        fontSize={10}
                        formatter={(value) =>
                          value ? formatAmount(value) : ''
                        }
                      />
                    </Bar>
                    <Bar
                      dataKey="expense"
                      name="هزینه"
                      fill="url(#expenseGradient)"
                      radius={[6, 6, 0, 0]}
                    >
                      <LabelList
                        dataKey="expense"
                        position="top"
                        fontSize={10}
                        formatter={(value) =>
                          value ? formatAmount(value) : ''
                        }
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {totals.balance >= 0 && (
          <div className={styles.tip}>
            <span className={styles.tipIcon}>
              <img src={lightbulbIcon} alt="" width="28" height="28" />
            </span>
            <div className={styles.tipText}>
              <strong>{tip.title}</strong>
              <span>{tip.text}</span>
            </div>
          </div>
          )}
        </>
      )}
    </div>
  );
}

export default DashboardPage;

# پنل مدیریت هزینه

یک برنامهٔ ساده برای ثبت و مشاهدهٔ تراکنش‌های مالی (درآمد و هزینه) و دیدن خلاصهٔ وضعیت مالی در قالب داشبورد و نمودار. ساخته‌شده با React و Vite.

## امکانات

- **داشبورد**: مجموع درآمد، مجموع هزینه و تراز، نمودار دونات سهم درآمد و هزینه، نمودار میله‌ای درآمد و هزینهٔ ماهانه و یک پیام وضعیت مالی
- **تراکنش‌ها**: نمایش لیست (جدول در دسکتاپ، کارت در موبایل)
- افزودن تراکنش با فرم داخل مودال (باتم‌شیت در موبایل) و اعتبارسنجی تاریخ، مبلغ و شرح
- حذف تراکنش
- ذخیرهٔ تراکنش‌ها در `localStorage` (کلید `expenseTrackerData`)
- مسیریابی با سه صفحه: `/dashboard`، `/expenses` و صفحهٔ ۴۰۴
- طراحی واکنش‌گرا برای دسکتاپ و موبایل

## فناوری‌ها

- React 19 و Vite
- react-router-dom برای مسیریابی
- Context API و `useReducer` برای مدیریت state
- Recharts برای نمودارها
- CSS Modules برای استایل

## اجرا

    npm install
    npm run dev

## دستورها

- `npm run dev` اجرای محیط توسعه
- `npm run build` ساخت نسخهٔ نهایی
- `npm run lint` بررسی کد با ESLint

## ساختار

    src/
      components/     کامپوننت‌های مشترک، هر کدام در پوشهٔ خودش
        AddTransactionForm/   فرم افزودن تراکنش
        Header/               هدر و لینک‌های ناوبری
        Layout/               قالب مشترک صفحه‌ها
        TransactionTable/     جدول (و کارت‌های موبایل) تراکنش‌ها
      context/        state برنامه
        TransactionContext.js     ساخت Context
        TransactionProvider.jsx   Provider با useReducer
        transactionReducer.js     reducer و خواندن از localStorage
      icons/          آیکون‌ها و تصویرهای SVG و PNG
      pages/          صفحه‌ها
        DashboardPage/        داشبورد و نمودارها
        TransactionsPage/     صفحهٔ تراکنش‌ها
        NotFoundPage/         صفحهٔ ۴۰۴
      App.jsx         تعریف مسیرها و Provider
      main.jsx        نقطهٔ شروع برنامه

## مدیریت state

تراکنش‌ها در `TransactionProvider` با `useReducer` نگهداری می‌شوند و از طریق `useContext` در جدول، فرم و داشبورد در دسترس‌اند. reducer سه عمل دارد:

- `ADD_TRANSACTION` افزودن تراکنش
- `DELETE_TRANSACTION` حذف تراکنش با شناسه
- `EDIT_TRANSACTION` ویرایش تراکنش

## داشبورد

مجموع‌ها و داده‌های ماهانه در `DashboardPage` با `filter` و `reduce` حساب می‌شوند و با `useMemo` فقط وقتی تراکنش‌ها عوض شوند دوباره محاسبه می‌شوند. اگر تراکنشی وجود نداشته باشد، به‌جای نمودارها یک پیام نشان داده می‌شود و پیام وضعیت مالی فقط وقتی تراز صفر یا مثبت باشد دیده می‌شود.
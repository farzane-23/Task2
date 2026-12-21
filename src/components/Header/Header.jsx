import { NavLink } from 'react-router-dom';
import logo from '../../icons/logo.svg';
import styles from './Header.module.css';

function getItemClass({ isActive }) {
  return isActive ? `${styles.item} ${styles.active}` : styles.item;
}

function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.menu}>
        <div className={styles.logo}>
          <img src={logo} alt="جیب‌تو" />
        </div>
        <div className={styles.links}>
          <NavLink to="/dashboard" end className={getItemClass}>
            داشبورد
          </NavLink>
          <NavLink to="/expenses" end className={getItemClass}>
            لیست هزینه‌ها
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Header;

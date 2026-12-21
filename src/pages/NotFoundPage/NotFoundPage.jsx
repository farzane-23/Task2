import notFoundImage from '../../icons/404.png';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <img
      className={styles.card}
      src={notFoundImage}
      alt="صفحه مورد نظر پیدا نشد!"
    />
  );
}

export default NotFoundPage;

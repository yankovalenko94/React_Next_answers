import { BellIcon, MoonIcon, SunIcon } from '../../shared/ui/Icons';
import styles from './Layout.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.orderNotice}><BellIcon /><span>3 new orders</span></div>
      <div className={styles.headerDivider} aria-hidden="true" />
      <div className={styles.themeSwitch} role="group" aria-label="Theme preview">
        <button className={styles.themeActive} type="button"><SunIcon />Light</button>
        <button type="button"><MoonIcon />Dark</button>
      </div>
    </header>
  );
}

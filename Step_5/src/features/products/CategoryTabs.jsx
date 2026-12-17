import styles from './Products.module.css';

export function CategoryTabs() {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Product categories">
      <button className={styles.activeTab} type="button" role="tab" aria-selected="true">All</button>
      <button type="button" role="tab" aria-selected="false">Rings</button>
      <button type="button" role="tab" aria-selected="false">Jewelry</button>
      <button type="button" role="tab" aria-selected="false">Gemstones</button>
    </div>
  );
}

import styles from './Products.module.css';

const categories = [
  { value: null, label: 'All' },
  { value: 'rings', label: 'Rings' },
  { value: 'jewelry', label: 'Jewelry' },
  { value: 'gemstones', label: 'Gemstones' },
];

export function CategoryTabs({ category, onCategoryChange }) {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Product categories">
      {categories.map(({ value, label }) => (
        <button
          key={label}
          className={category === value ? styles.activeTab : undefined}
          type="button"
          role="tab"
          aria-selected={category === value}
          onClick={() => onCategoryChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

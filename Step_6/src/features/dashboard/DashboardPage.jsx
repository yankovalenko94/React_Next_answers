import { NewOrdersTable } from './NewOrdersTable';
import { TopProductsChart } from './TopProductsChart';
import styles from './Dashboard.module.css';

export function DashboardPage() {
  return (
    <div className={styles.page} id="dashboard">
      <h1>Dashboard</h1>
      <NewOrdersTable />
      <TopProductsChart />
    </div>
  );
}

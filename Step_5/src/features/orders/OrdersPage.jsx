import { OrdersTable } from "./OrdersTable";
import { StatusTabs } from "./StatusTabs";
// import { ChangeStatusModal } from './ChangeStatusModal';
import styles from "./Orders.module.css";

export function OrdersPage() {
	return (
		<div className={styles.page} id="orders">
			<h1>Orders</h1>
			<StatusTabs />
			<OrdersTable />
			{/* Mount <ChangeStatusModal /> here for the static confirmation preview. */}
		</div>
	);
}

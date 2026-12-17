import { useState } from "react";
import { OrdersTable } from "./OrdersTable";
import { StatusTabs } from "./StatusTabs";
// import { ChangeStatusModal } from './ChangeStatusModal';
import styles from "./Orders.module.css";

export function OrdersPage() {
	const [status, setStatus] = useState(null);

	return (
		<div className={styles.page} id="orders">
			<h1>Orders</h1>
			<StatusTabs status={status} onStatusChange={setStatus} />
			<OrdersTable status={status} />
			{/* Mount <ChangeStatusModal /> here for the static confirmation preview. */}
		</div>
	);
}

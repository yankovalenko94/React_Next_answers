import { useState } from "react";
import { useAsyncData } from "../../hooks/useAsyncData";
import { getOrders } from "../../services/orders";
import { ErrorState } from "../../shared/ui/ErrorState";
import { Spinner } from "../../shared/ui/Spinner";
import { ChangeStatusModal } from "./ChangeStatusModal";
import styles from "./Orders.module.css";

export function OrdersTable({ status }) {
	const [pendingChange, setPendingChange] = useState(null);
	const key = status
		? `/api/orders?status=${encodeURIComponent(status)}`
		: "/api/orders";
	const {
		data: orders,
		loading,
		error,
	} = useAsyncData(key, () => getOrders({ status }));

	if (loading) return <Spinner />;
	if (error) return <ErrorState />;

	return (
		<>
			<div className={styles.tablePanel}>
				<div className={styles.tableScroll}>
					<table className={styles.table}>
						<thead>
							<tr>
								<th>Order</th>
								<th>Customer</th>
								<th>Phone</th>
								<th>Items</th>
								<th>Total</th>
								<th>Status</th>
							</tr>
						</thead>
						<tbody>
							{orders.map((order) => (
								<tr key={order.id}>
									<td className={styles.orderId}>#{order.id}</td>
									<td className={styles.customer}>{order.customerName}</td>
									<td>{order.customerPhone}</td>
									<td>{order.items}</td>
									<td className={styles.price}>{order.total}</td>
									<td>
										<select
											aria-label={`Status for order ${order.id}`}
											value={order.status}
											onChange={(event) =>
												setPendingChange({
													orderId: order.id,
													fromStatus: order.status,
													toStatus: event.target.value,
												})
											}
										>
											<option>New</option>
											<option>In progress</option>
											<option>Closed</option>
										</select>
									</td>
								</tr>
							))}
						</tbody>
					</table>
					{orders.length === 0 && <p>No orders found.</p>}
				</div>
			</div>
			{pendingChange && (
				<ChangeStatusModal
					{...pendingChange}
					onClose={() => setPendingChange(null)}
				/>
			)}
		</>
	);
}

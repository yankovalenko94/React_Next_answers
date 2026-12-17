import { useEffect, useState } from "react";
import { getOrders } from "../../services/orders";
import { ErrorState } from "../../shared/ui/ErrorState";
import { Spinner } from "../../shared/ui/Spinner";
import styles from "./Orders.module.css";

export function OrdersTable() {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();
		getOrders({ signal: controller.signal })
			.then(setOrders)
			.catch((requestError) => {
				if (requestError.name !== "AbortError") setError(requestError);
			})
			.finally(() => {
				if (!controller.signal.aborted) setLoading(false);
			});
		return () => controller.abort();
	}, []);

	if (loading) return <Spinner />;
	if (error) return <ErrorState />;

	return (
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
										defaultValue={order.status}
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
	);
}

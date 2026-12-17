import solsticeRing from "../../assets/products/solstice-ring.jpg";
import pearlEarrings from "../../assets/products/pearl-drop-earrings.jpg";
import auroraPendant from "../../assets/products/aurora-pendant.jpg";
import styles from "./Dashboard.module.css";

export function NewOrdersTable() {
	return (
		<section className={styles.panel} aria-labelledby="new-orders-title">
			<h2 id="new-orders-title">New orders requiring attention</h2>
			<div className={styles.tableScroll}>
				<table className={styles.table}>
					<thead>
						<tr>
							<th>Order number</th>
							<th>Customer</th>
							<th>Items</th>
							<th>Total</th>
							<th>Status</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td className={styles.orderId} data-label="Order">
								#10047
							</td>
							<td className={styles.customer} data-label="Customer">
								Emma Laurent
							</td>
							<td data-label="Items">
								<div className={styles.item}>
									<img src={solsticeRing} alt="" />
									<span>
										Solstice Ring<small>1 × €790.00</small>
									</span>
								</div>
							</td>
							<td className={styles.price} data-label="Total">
								€790.00
							</td>
							<td data-label="Status">
								<span className={styles.status}>New</span>
							</td>
						</tr>
						<tr>
							<td className={styles.orderId} data-label="Order">
								#10048
							</td>
							<td className={styles.customer} data-label="Customer">
								Lucas Martin
							</td>
							<td data-label="Items">
								<div className={styles.item}>
									<img src={pearlEarrings} alt="" />
									<span>
										Pearl Drop Earrings<small>1 × €450.00</small>
									</span>
								</div>
							</td>
							<td className={styles.price} data-label="Total">
								€450.00
							</td>
							<td data-label="Status">
								<span className={styles.status}>New</span>
							</td>
						</tr>
						<tr>
							<td className={styles.orderId} data-label="Order">
								#10050
							</td>
							<td className={styles.customer} data-label="Customer">
								Julien Moreau
							</td>
							<td data-label="Items">
								<div className={styles.item}>
									<img src={auroraPendant} alt="" />
									<span>
										Aurora Pendant<small>1 × €620.00</small>
									</span>
								</div>
							</td>
							<td className={styles.price} data-label="Total">
								€620.00
							</td>
							<td data-label="Status">
								<span className={styles.status}>New</span>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>
	);
}

import { DashboardIcon, OrdersIcon, ProductsIcon } from "../../shared/ui/Icons";
import styles from "./Layout.module.css";

export function Sidebar({ page }) {
	return (
		<aside className={styles.sidebar}>
			<a
				className={styles.brand}
				href="#dashboard"
				aria-label="Lumière dashboard"
			>
				LUMIÈRE
			</a>
			<nav className={styles.navigation} aria-label="Main navigation">
				<a
					className={`${styles.navLink} ${styles.navLinkActive}`}
					href="#dashboard"
					aria-current="page"
				>
					<DashboardIcon />
					Dashboard
				</a>
				<a className={styles.navLink} href="#products">
					<ProductsIcon />
					Products
				</a>
				<a className={styles.navLink} href="#orders">
					<OrdersIcon />
					Orders
				</a>
			</nav>
		</aside>
	);
}

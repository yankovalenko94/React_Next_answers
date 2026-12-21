import { NavLink } from "react-router";
import { DashboardIcon, OrdersIcon, ProductsIcon } from "../../shared/ui/Icons";
import styles from "./Layout.module.css";

export function Sidebar({ page }) {
	const navClass = ({ isActive }) =>
		`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`;

	return (
		<aside className={styles.sidebar}>
			<NavLink className={styles.brand} to="/" aria-label="Lumière dashboard">
				LUMIÈRE
			</NavLink>
			<nav className={styles.navigation} aria-label="Main navigation">
				<NavLink className={navClass} to="/" end>
					<DashboardIcon />
					Dashboard
				</NavLink>
				<NavLink className={navClass} to="/products">
					<ProductsIcon />
					Products
				</NavLink>
				<NavLink className={navClass} to="/orders">
					<OrdersIcon />
					Orders
				</NavLink>
			</nav>
		</aside>
	);
}

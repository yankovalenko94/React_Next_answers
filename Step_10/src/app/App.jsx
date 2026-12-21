import { useEffect, useState } from "react";
import { Header } from "./layout/Header";
import { Sidebar } from "./layout/Sidebar";
// import { DashboardPage } from "../features/dashboard/DashboardPage";
import { ProductsPage } from "../features/products/ProductsPage";
import { ProductDetailPage } from "../features/products/ProductDetailPage";
import { OrdersPage } from "../features/orders/OrdersPage";
// import { Spinner } from "../shared/ui/Spinner";
// import { ErrorState } from "../shared/ui/ErrorState";

import { useTheme } from "./theme/ThemeContext";

import styles from "./App.module.css";

export function App() {
	const { theme } = useTheme();

	return (
		<div className={styles.app} data-theme={theme}>
			<Sidebar />
			<div className={styles.workspace}>
				<Header />
				<main className={styles.main} id="main-content">
					{/* <DashboardPage /> */}
					{/* Swap the page above for one of these static page previews: */}
					<OrdersPage />
					{/* <ProductsPage /> */}
					{/* <ProductDetailPage /> */}
					{/* <Spinner /> */}
					{/* <ErrorState /> */}
				</main>
			</div>
			<div id="modal-root"></div>
		</div>
	);
}

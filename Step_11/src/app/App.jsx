import { Route, Routes, Navigate } from "react-router";
import { useEffect, useState } from "react";
import { Header } from "./layout/Header";
import { Sidebar } from "./layout/Sidebar";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { ProductsPage } from "../features/products/ProductsPage";
import { ProductDetailPage } from "../features/products/ProductDetailPage";
import { OrdersPage } from "../features/orders/OrdersPage";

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
					<Routes>
						<Route path="/" element={<DashboardPage />} />
						<Route path="/products" element={<ProductsPage />} />
						<Route path="/products/:id" element={<ProductDetailPage />} />
						<Route path="/orders" element={<OrdersPage />} />
						<Route path="*" element={<Navigate to="/" replace />} />
					</Routes>
				</main>
			</div>
			<div id="modal-root"></div>
		</div>
	);
}

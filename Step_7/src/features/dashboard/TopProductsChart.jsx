import styles from "./Dashboard.module.css";

export function TopProductsChart() {
	return (
		<section className={styles.panel} aria-labelledby="top-products-title">
			<h2 id="top-products-title">Top products by orders</h2>
			<div
				className={styles.chart}
				role="img"
				aria-label="Top products by orders: Solstice Ring 18, Pearl Drop Earrings 14, Aurora Pendant 12, Eclipse Bracelet 9, Lumière Hoops 7"
			>
				<div className={styles.chartRow}>
					<span>Solstice Ring</span>
					<div className={styles.track}>
						<div className={`${styles.bar} ${styles.bar18}`} />
					</div>
					<strong>18</strong>
				</div>
				<div className={styles.chartRow}>
					<span>Pearl Drop Earrings</span>
					<div className={styles.track}>
						<div className={`${styles.bar} ${styles.bar14}`} />
					</div>
					<strong>14</strong>
				</div>
				<div className={styles.chartRow}>
					<span>Aurora Pendant</span>
					<div className={styles.track}>
						<div className={`${styles.bar} ${styles.bar12}`} />
					</div>
					<strong>12</strong>
				</div>
				<div className={styles.chartRow}>
					<span>Eclipse Bracelet</span>
					<div className={styles.track}>
						<div className={`${styles.bar} ${styles.bar9}`} />
					</div>
					<strong>9</strong>
				</div>
				<div className={styles.chartRow}>
					<span>Lumière Hoops</span>
					<div className={styles.track}>
						<div className={`${styles.bar} ${styles.bar7}`} />
					</div>
					<strong>7</strong>
				</div>
				<div className={styles.axis}>
					<span>0</span>
					<span>4</span>
					<span>8</span>
					<span>12</span>
					<span>16</span>
					<span>20</span>
				</div>
				<p className={styles.axisLabel}>Number of orders</p>
			</div>
		</section>
	);
}

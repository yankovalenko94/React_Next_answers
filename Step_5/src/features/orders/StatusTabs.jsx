import styles from "./Orders.module.css";

export function StatusTabs() {
	return (
		<div className={styles.tabs} role="tablist" aria-label="Order statuses">
			<button
				className={styles.activeTab}
				type="button"
				role="tab"
				aria-selected="true"
			>
				All
			</button>
			<button type="button" role="tab" aria-selected="false">
				New
			</button>
			<button type="button" role="tab" aria-selected="false">
				In progress
			</button>
			<button type="button" role="tab" aria-selected="false">
				Closed
			</button>
		</div>
	);
}

import styles from "./Orders.module.css";

const statuses = [
	{ value: null, label: "All" },
	{ value: "new", label: "New" },
	{ value: "in_progress", label: "In progress" },
	{ value: "closed", label: "Closed" },
];

export function StatusTabs({ status, onStatusChange }) {
	return (
		<div className={styles.tabs} role="tablist" aria-label="Order statuses">
			{statuses.map(({ value, label }) => (
				<button
					key={label}
					className={status === value ? styles.activeTab : undefined}
					type="button"
					role="tab"
					aria-selected={status === value}
					onClick={() => onStatusChange(value)}
				>
					{label}
				</button>
			))}
		</div>
	);
}

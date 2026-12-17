import styles from "./Feedback.module.css";

export function Spinner() {
	return (
		<div className={styles.spinnerWrap} role="status" aria-label="Loading">
			<span className={styles.spinner} />
			<span>Loading…</span>
		</div>
	);
}

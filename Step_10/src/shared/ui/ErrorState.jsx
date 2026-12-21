import styles from "./Feedback.module.css";

export function ErrorState() {
	return (
		<div className={styles.error} role="alert">
			<h2>Something went wrong</h2>
			<p>We could not load this content. Please try again later.</p>
		</div>
	);
}

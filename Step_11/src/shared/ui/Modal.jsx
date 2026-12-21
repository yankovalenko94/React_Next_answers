import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.css";

export function Modal({ children, titleId, onClose, compact = false }) {
	const dialogRef = useRef(null);

	useEffect(() => {
		const previouslyFocused = document.activeElement;
		const dialog = dialogRef.current;
		const modalRoot = document.getElementById("modal-root");
		const background = [...modalRoot.parentElement.children].filter(
			(element) => element !== modalRoot,
		);
		const previousInert = background.map((element) => element.inert);
		background.forEach((element) => {
			element.inert = true;
		});
		dialog?.focus();

		function handleKeyDown(event) {
			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
			}
			if (event.key !== "Tab" || !dialog) return;

			const focusable = [
				...dialog.querySelectorAll(
					'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
				),
			];
			if (focusable.length === 0) {
				event.preventDefault();
				return;
			}
			const first = focusable[0];
			const last = focusable.at(-1);
			if (
				event.shiftKey &&
				(document.activeElement === first || document.activeElement === dialog)
			) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		}

		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			background.forEach((element, index) => {
				element.inert = previousInert[index];
			});
			previouslyFocused?.focus();
		};
	}, [onClose]);

	return createPortal(
		<div
			className={styles.backdrop}
			onMouseDown={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			<section
				ref={dialogRef}
				className={`${styles.dialog} ${compact ? styles.compact : ""}`}
				role="dialog"
				aria-modal="true"
				aria-labelledby={titleId}
				tabIndex={-1}
			>
				{children}
			</section>
		</div>,
		document.getElementById("modal-root"),
	);
}

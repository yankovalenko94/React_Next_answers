import { CloseIcon } from "../../shared/ui/Icons";
import modal from "../../shared/ui/Modal.module.css";

export function ChangeStatusModal() {
	return (
		<div className={modal.backdrop}>
			<section
				className={`${modal.dialog} ${modal.compact}`}
				role="dialog"
				aria-modal="true"
				aria-labelledby="change-status-title"
			>
				<div className={modal.heading}>
					<h2 id="change-status-title">Change order status?</h2>
					<button className={modal.iconButton} type="button" aria-label="Close">
						<CloseIcon />
					</button>
				</div>
				<p className={modal.message}>
					Change order <strong>#10047</strong> from <strong>New</strong> to{" "}
					<strong>In progress</strong>?
				</p>
				<div className={modal.actions}>
					<button className={modal.secondary} type="button">
						Cancel
					</button>
					<button className={modal.primary} type="button">
						Confirm change
					</button>
				</div>
			</section>
		</div>
	);
}

import { CloseIcon } from "../../shared/ui/Icons";
import { Modal } from "../../shared/ui/Modal";
import modal from "../../shared/ui/Modal.module.css";

export function ChangeStatusModal({ orderId, fromStatus, toStatus, onClose }) {
	return (
		<Modal titleId="change-status-title" onClose={onClose} compact>
			<div className={modal.heading}>
				<h2 id="change-status-title">Change order status?</h2>
				<button
					className={modal.iconButton}
					type="button"
					aria-label="Close"
					onClick={onClose}
				>
					<CloseIcon />
				</button>
			</div>
			<p className={modal.message}>
				Change order <strong>#{orderId}</strong> from{" "}
				<strong>{fromStatus}</strong> to <strong>{toStatus}</strong>?
			</p>
			<div className={modal.actions}>
				<button className={modal.secondary} type="button" onClick={onClose}>
					Cancel
				</button>
				<button className={modal.primary} type="button" disabled>
					Confirm change
				</button>
			</div>
		</Modal>
	);
}

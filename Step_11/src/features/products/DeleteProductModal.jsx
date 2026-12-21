import { Modal } from "../../shared/ui/Modal";
import { CloseIcon } from "../../shared/ui/Icons";
import modal from "../../shared/ui/Modal.module.css";

export function DeleteProductModal({ productName, onClose }) {
	return (
		<Modal titleId="delete-product-title" onClose={onClose} compact>
			<div className={modal.heading}>
				<h2 id="delete-product-title">Delete product?</h2>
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
				Delete {productName}? This action cannot be undone.
			</p>
			<div className={modal.actions}>
				<button className={modal.secondary} type="button" onClick={onClose}>
					Cancel
				</button>
				<button className={modal.primary} type="button" disabled>
					Delete product
				</button>
			</div>
		</Modal>
	);
}

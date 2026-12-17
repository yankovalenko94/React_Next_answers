import { CloseIcon } from "../../shared/ui/Icons";
import modal from "../../shared/ui/Modal.module.css";

export function DeleteProductModal() {
	return (
		<div className={modal.backdrop}>
			<section
				className={`${modal.dialog} ${modal.compact}`}
				role="dialog"
				aria-modal="true"
				aria-labelledby="delete-product-title"
			>
				<div className={modal.heading}>
					<h2 id="delete-product-title">Delete product?</h2>
					<button className={modal.iconButton} type="button" aria-label="Close">
						<CloseIcon />
					</button>
				</div>
				<p className={modal.message}>
					Delete Solstice Ring? This action cannot be undone.
				</p>
				<div className={modal.actions}>
					<button className={modal.secondary} type="button">
						Cancel
					</button>
					<button className={modal.primary} type="button">
						Delete product
					</button>
				</div>
			</section>
		</div>
	);
}

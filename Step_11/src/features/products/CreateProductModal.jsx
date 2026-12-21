import { Modal } from "../../shared/ui/Modal";
import { CloseIcon } from "../../shared/ui/Icons";
import modal from "../../shared/ui/Modal.module.css";

export function CreateProductModal({ onClose }) {
	return (
		<Modal titleId="create-product-title" onClose={onClose}>
			<div className={modal.heading}>
				<h2 id="create-product-title">Create product</h2>
				<button
					className={modal.iconButton}
					type="button"
					aria-label="Close"
					onClick={onClose}
				>
					<CloseIcon />
				</button>
			</div>
			<form className={modal.form}>
				<label>
					Name
					<input name="name" type="text" placeholder="Product name" />
				</label>
				<label>
					Category
					<select name="category" defaultValue="rings">
						<option value="rings">Rings</option>
						<option value="jewelry">Jewelry</option>
						<option value="gemstones">Gemstones</option>
					</select>
				</label>
				<label>
					Price (€)
					<input
						name="price"
						type="number"
						min="0"
						step="0.01"
						placeholder="0.00"
					/>
				</label>
				<label>
					Image URL
					<input
						name="imageUrl"
						type="url"
						placeholder="https://example.com/image.jpg"
					/>
				</label>
				<div className={modal.actions}>
					<button className={modal.secondary} type="button" onClick={onClose}>
						Cancel
					</button>
					<button className={modal.primary} type="button" disabled>
						Create product
					</button>
				</div>
			</form>
		</Modal>
	);
}

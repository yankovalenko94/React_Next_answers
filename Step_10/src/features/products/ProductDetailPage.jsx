import solsticeRing from "../../assets/products/solstice-ring.jpg";
import solsticeRingDark from "../../assets/products/solstice-ring-dark.jpg";
import { ArrowLeftIcon, TrashIcon } from "../../shared/ui/Icons";
import { DeleteProductModal } from "./DeleteProductModal";
import { useState } from "react";
import styles from "./Products.module.css";

export function ProductDetailPage() {
	const [isDeleteOpen, setDeleteOpen] = useState(false);
	return (
		<div className={styles.detailPage} id="product-detail">
			<a className={styles.backLink} href="#products">
				<ArrowLeftIcon />
				Products
			</a>
			<h1>Solstice Ring</h1>
			<div className={styles.detailGrid}>
				<div className={styles.detailImage}>
					<img
						className={styles.detailImageLight}
						src={solsticeRing}
						alt="Gold solitaire ring with a round diamond"
					/>
					<img
						className={styles.detailImageDark}
						src={solsticeRingDark}
						alt="Gold solitaire ring with a round diamond"
					/>
				</div>
				<div className={styles.detailPanel}>
					<dl>
						<div>
							<dt>Name</dt>
							<dd>Solstice Ring</dd>
						</div>
						<div>
							<dt>Category</dt>
							<dd>Rings</dd>
						</div>
						<div>
							<dt>Price</dt>
							<dd>€790.00</dd>
						</div>
					</dl>
					<button
						className={styles.deleteButton}
						type="button"
						onClick={() => setDeleteOpen(true)}
					>
						<TrashIcon />
						Delete product
					</button>
				</div>
			</div>
			{isDeleteOpen && (
				<DeleteProductModal onClose={() => setDeleteOpen(false)} />
			)}
		</div>
	);
}

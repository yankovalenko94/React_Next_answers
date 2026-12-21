import { useState } from "react";
import { PlusIcon } from "../../shared/ui/Icons";
import { CategoryTabs } from "./CategoryTabs";
import { ProductTable } from "./ProductTable";
// import { CreateProductModal } from './CreateProductModal';
import styles from "./Products.module.css";

export function ProductsPage() {
	const [category, setCategory] = useState(null);

	return (
		<div className={styles.page} id="products">
			<div className={styles.pageTop}>
				<h1>Products</h1>
				<button className={styles.primaryButton} type="button">
					<PlusIcon />
					Create product
				</button>
			</div>
			<CategoryTabs category={category} onCategoryChange={setCategory} />
			<ProductTable category={category} />
			{/* Mount <CreateProductModal /> here for the static modal preview. */}
		</div>
	);
}

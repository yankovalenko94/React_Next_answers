import { useTheme } from "../theme/ThemeContext";
import { BellIcon, MoonIcon, SunIcon } from "../../shared/ui/Icons";
import styles from "./Layout.module.css";

export function Header() {
	const { theme, setTheme } = useTheme();

	return (
		<header className={styles.header}>
			<div className={styles.orderNotice}>
				<BellIcon />
				<span>3 new orders</span>
			</div>
			<div className={styles.headerDivider} aria-hidden="true" />
			<div className={styles.themeSwitch} role="group" aria-label="Theme">
				<button
					className={theme === "light" ? styles.themeActive : undefined}
					type="button"
					aria-pressed={theme === "light"}
					onClick={() => setTheme("light")}
				>
					<SunIcon />
					Light
				</button>
				<button
					className={theme === "dark" ? styles.themeActive : undefined}
					type="button"
					aria-pressed={theme === "dark"}
					onClick={() => setTheme("dark")}
				>
					<MoonIcon />
					Dark
				</button>
			</div>
		</header>
	);
}

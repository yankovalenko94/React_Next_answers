import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "lumiere-theme";

function getStoredTheme() {
	try {
		const storedTheme = localStorage.getItem(STORAGE_KEY);
		return storedTheme === "dark" ? "dark" : "light";
	} catch {
		return "light";
	}
}

export function ThemeProvider({ children }) {
	const [theme, setTheme] = useState(getStoredTheme);

	useEffect(() => {
		try {
			localStorage.setItem(STORAGE_KEY, theme);
		} catch {
			// The theme still works for this page when storage is unavailable
		}
	}, [theme]);

	return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (!context) throw new Error("useTheme must be used within ThemeProvider");
	return context;
}

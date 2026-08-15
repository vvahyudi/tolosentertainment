/// <reference types="vite/client" />

interface Window {
	fbq?: (
		action: "track" | "trackCustom",
		event: string,
		params?: Record<string, unknown>,
	) => void
}

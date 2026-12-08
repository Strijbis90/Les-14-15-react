export function calculateReadTime(text) {
    const words = text.trim().split(/\s+/);
    const minutes = (words.length / 100) * 0.3;

    return Math.max(1, Math.round(minutes));
}
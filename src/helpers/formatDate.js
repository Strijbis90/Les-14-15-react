export function formatDate(isoString) {
    const date = new Date(isoString);

    return date.toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}
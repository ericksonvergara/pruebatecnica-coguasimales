
export default function formatDate(dateString: string): string {
    const rawDate = dateString; 
    const date = new Date(rawDate);
    const formatted = date.toLocaleString("es-CO", {
        dateStyle: "short",
    });
    return formatted;
}

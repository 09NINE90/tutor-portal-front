export function truncateText(text: string | null | undefined, maxLength: number, ellipsis: string = '...'): string {
    if (!text) {
        return '';
    }
    if (text.length <= maxLength) return text;

    let truncated = text.slice(0, maxLength);

    const lastSpace = truncated.lastIndexOf(' ');
    if (lastSpace > 0) {
        truncated = truncated.slice(0, lastSpace);
    }

    return truncated + ellipsis;
}

export function truncateTextByWords(text: string | null, maxWords: number, ellipsis: string = '...'): string {
    if (!text) {
        return '';
    }
    const words = text.split(' ');
    if (words.length <= maxWords) return text;

    return words.slice(0, maxWords).join(' ') + ellipsis;
}

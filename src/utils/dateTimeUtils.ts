export const formatUTCDateTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-CA', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'UTC'
    }).format(date)
        .replace(/(\d{4})-(\d{2})-(\d{2})/, '$1-$2-$3');
}

export const toLocaleTime = (date: Date) => {
    return new Date(date).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    })
}

export const formatDueAtUTC = (localString: string): string => {
    if (!localString) return '';
    const utcDate = new Date(localString + ':00');
    return utcDate.toISOString();
};

export const toLocaleDateTime = (date: Date | undefined | null) => {
    if (!date) return '';
    return new Date(date).toLocaleTimeString([], {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: "2-digit",
        minute: "2-digit",
    })
}

export const toLocaleDate = (date: Date) => {
    return new Date(date).toLocaleDateString([], {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    })
}

export const formatDividerDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (isSameDay(date, today)) {
        return 'Сегодня';
    }
    if (isSameDay(date, yesterday)) {
        return 'Вчера';
    }

    return toLocaleDate(date);
}

export const isSameDay = (date1: Date, date2: Date) => {
    return (
        date1.getDate() === date2.getDate() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getFullYear() === date2.getFullYear()
    );
}
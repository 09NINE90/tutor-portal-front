const declension = (value: number, forms: [string, string, string]): string => {
    const absValue = Math.abs(value);
    const num = Math.floor(absValue);
    const lastDigit = num % 10;
    const lastTwoDigits = num % 100;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return forms[2];
    }

    switch (lastDigit) {
        case 1:
            return forms[0];
        case 2:
        case 3:
        case 4:
            return forms[1];
        default:
            return forms[2];
    }
};

export const getPointByValue = (value: number) =>
    `${value} ${declension(value, ['балл', 'балла', 'баллов'])}`;

export const getPointByValueTextOnly = (value: number) =>
    `${declension(value, ['балл', 'балла', 'баллов'])}`;

export const getFileByValue = (value: number) =>
    `${value} ${declension(value, ['файл', 'файла', 'файлов'])}`;

const getMinutesByValue = (value: number) =>
    `${value} ${declension(value, ['минута', 'минуты', 'минут'])}`;

export const isLongText = (body: string, maxLines: number = 3): boolean => {
    const linesCount = body.split('\n').length;
    const charsCount = body.replace(/\n/g, '').length;
    return linesCount > maxLines || charsCount > 200;
};
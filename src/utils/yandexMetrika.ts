declare global {
    interface Window {
        ym?: (id: number, action: string, ...args: any[]) => void;
    }
}

export const sendYandexMetrica = (event: string, data?: any) => {
    if (typeof window !== 'undefined' && window.ym) {
        window.ym(106686064, event, data);
    }
};
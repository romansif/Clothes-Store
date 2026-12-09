const TIME_ZONE = 'Asia/Tashkent';

export const formatOrderDate = (date: Date): string =>
    date.toLocaleDateString('en-US', { timeZone: TIME_ZONE });

export const formatOrderTime = (date: Date): string =>
    date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: TIME_ZONE });
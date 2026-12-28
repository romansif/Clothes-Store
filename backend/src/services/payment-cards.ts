import { cardFingerprint, HttpError } from '#middleware/security';

export type Scenario = 'success' | 'insufficient_funds' | 'card_declined' | '3ds';

export const TEST_CARDS: { number: string; scenario: Scenario }[] = [
    { number: '4242424242424242', scenario: 'success' },          // Visa
    { number: '5555555555554444', scenario: 'success' },          // Mastercard
    { number: '8600000000000007', scenario: 'success' },          // Uzcard
    { number: '9860000000000000', scenario: 'success' },          // Humo
    { number: '4000000000009995', scenario: 'insufficient_funds' },
    { number: '4000000000000002', scenario: 'card_declined' },
    { number: '4000000000003220', scenario: '3ds' },
];

export const brandOf = (digits: string): string => {
    if (digits.startsWith('8600')) return 'uzcard';
    if (digits.startsWith('9860')) return 'humo';
    if (digits.startsWith('4')) return 'visa';
    if (/^(5[1-5]|2(22[1-9]|2[3-9]|[3-6]|7[01]|720))/.test(digits)) return 'mastercard';
    return 'unknown';
};

const luhn = (digits: string): boolean =>
    [...digits].reverse().reduce((sum, char, i) => {
        const n = Number(char) * (i % 2 ? 2 : 1);
        return sum + (n > 9 ? n - 9 : n);
    }, 0) % 10 === 0;

const fail = (field: string, message: string): never => {
    throw new HttpError(400, message, { [field]: message });
};

export const checkCvv = (cvv: unknown): void => {
    if (typeof cvv !== 'string' || !/^\d{3}$/.test(cvv)) fail('cvv', 'Invalid CVV');
};

// expiry в формате MM/YY, карта действует до конца месяца
export const checkExpiry = (expiry: unknown): void => {
    const match = typeof expiry === 'string' ? /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(expiry) : null;
    if (!match || new Date(2000 + Number(match[2]), Number(match[1]), 1) <= new Date()) {
        fail('expiry', 'Card is expired or the date is invalid');
    }
};

// Полный номер и CVV только проверяются, никуда не сохраняются и не логируются
export const checkNewCard = (card: Record<string, unknown>) => {
    const digits = String(card.number ?? '').replace(/[\s-]/g, '');
    if (!/^\d{16}$/.test(digits) || !luhn(digits)) fail('number', 'Invalid card number');
    checkExpiry(card.expiry);
    checkCvv(card.cvv);

    const test = TEST_CARDS.find((c) => c.number === digits) ?? fail('number', 'Use one of the test cards');
    return { scenario: test.scenario, brand: brandOf(digits), last4: digits.slice(-4) };
};

export const testCardByFingerprint = (fingerprint: unknown) => {
    const test =
        TEST_CARDS.find((c) => cardFingerprint(c.number) === fingerprint) ??
        fail('savedPaymentId', 'This saved card is not a test card');
    return { scenario: test.scenario, brand: brandOf(test.number), last4: test.number.slice(-4) };
};

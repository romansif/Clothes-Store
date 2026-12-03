export const sendMail = async (
    to: string,
    subject: string,
    html: string,
    replyTo?: { email: string; name?: string },
): Promise<void> => {
    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
        console.warn('[mail] BREVO_API_KEY not set. Mail not sent:', { to, subject });
        return;
    }

    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
            sender: {
                email: process.env.MAIL_FROM_EMAIL,
                name: process.env.MAIL_FROM_NAME || 'THE NOIR',
            },
            to: [{ email: to }],
            ...(replyTo ? { replyTo } : {}),
            subject,
            htmlContent: html,
        }),
    });

    if (!res.ok) {
        throw new Error(`Brevo ${res.status}: ${await res.text()}`);
    }
};
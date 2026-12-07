import { HttpError, handle, clientKey, rateLimit, cleanText, isPlainObject, normalizeEmail } from '#middleware/security';
import { sendMail } from '#services/mail.service';

// сообщение попадает в HTML письма, поэтому экранируем всё, что ввёл пользователь
const escapeHtml = (value: string) =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const contactController = {
    send: handle('Failed to send the message', async (req, res) => {
        // не больше 5 сообщений в час с одного адреса
        rateLimit(`contact:${clientKey(req)}`, 5, 60 * 60 * 1000);

        const body = isPlainObject(req.body) ? req.body : {};
        const name = cleanText(body.name, 100);
        const email = normalizeEmail(body.email);
        const message = typeof body.message === 'string' ? body.message.trim() : '';

        if (!name || !email) {
            throw new HttpError(400, 'Name and email are required.');
        }
        if (message.length < 5 || message.length > 3000) {
            throw new HttpError(400, 'Message must be 5-3000 characters.');
        }

        const to = process.env.CONTACT_TO_EMAIL;
        if (!to) {
            throw new HttpError(500, 'Contact form is not configured.');
        }

        await sendMail(
            to,
            `Новое сообщение с сайта — ${name}`,
            `
    <div style="margin:0;padding:40px 15px;background:#0a0a0a;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
      <div style="max-width:520px;margin:0 auto;background:#111111;border:1px solid #252525;border-radius:12px;overflow:hidden;">

        <!-- Header -->
        <div style="padding:30px;text-align:center;border-bottom:1px solid #252525;">
          <h1 style="margin:0;font-size:26px;letter-spacing:7px;font-weight:700;color:#ffffff;">
            THE NOIR
          </h1>
          <p style="margin:10px 0 0;color:#777777;font-size:11px;letter-spacing:3px;text-transform:uppercase;">
            Contact notification
          </p>
        </div>

        <!-- Content -->
        <div style="padding:32px 30px;">
          <p style="margin:0 0 12px;color:#999999;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
            Website inquiry
          </p>

          <h2 style="margin:0 0 15px;font-size:23px;font-weight:600;color:#ffffff;">
            Новое сообщение
          </h2>

          <p style="margin:0 0 28px;color:#aaaaaa;font-size:14px;line-height:1.7;">
            Вы получили новое сообщение через контактную форму сайта THE NOIR.
            Ниже представлены данные отправителя и содержание обращения.
          </p>

          <!-- Sender information -->
          <div style="padding:20px;background:#191919;border:1px solid #292929;border-radius:8px;">
            <p style="margin:0 0 15px;color:#888888;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
              Информация об отправителе
            </p>

            <div style="margin-bottom:14px;">
              <p style="margin:0 0 5px;color:#777777;font-size:11px;">Имя</p>
              <p style="margin:0;color:#ffffff;font-size:14px;font-weight:600;">
                ${escapeHtml(name)}
              </p>
            </div>

            <div>
              <p style="margin:0 0 5px;color:#777777;font-size:11px;">Email адрес</p>
              <p style="margin:0;font-size:14px;">
                <a href="mailto:${escapeHtml(email)}" style="color:#d4d4d4;text-decoration:none;">
                  ${escapeHtml(email)}
                </a>
              </p>
            </div>
          </div>

          <!-- Message -->
          <div style="margin-top:25px;">
            <p style="margin:0 0 12px;color:#888888;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
              Содержание сообщения
            </p>

            <div style="padding:22px;background:#191919;border:1px solid #292929;border-radius:8px;">
              <p style="margin:0;color:#dddddd;font-size:14px;line-height:1.9;white-space:pre-wrap;overflow-wrap:anywhere;">${escapeHtml(message)}</p>
            </div>
          </div>

          <!-- Reply -->
          <div style="margin-top:28px;text-align:center;">
            <a href="mailto:${escapeHtml(email)}"
               style="display:inline-block;padding:13px 28px;background:#ffffff;color:#111111;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:1px;border-radius:5px;">
              ОТВЕТИТЬ ОТПРАВИТЕЛЮ
            </a>
          </div>
        </div>

        <!-- Footer -->
        <div style="padding:22px 30px;border-top:1px solid #252525;text-align:center;">
          <p style="margin:0 0 8px;color:#777777;font-size:11px;">
            THE NOIR — Refined essentials. Distinct identity.
          </p>
          <p style="margin:0;color:#555555;font-size:10px;">
            © ${new Date().getFullYear()} THE NOIR. All rights reserved.
          </p>
          <p style="margin:12px 0 0;color:#444444;font-size:10px;">
            Автоматическое уведомление с сайта.
          </p>
        </div>

      </div>
    </div>
    `,
            { email, name },
        );

        res.json({ ok: true });
    }),
};

export default contactController;
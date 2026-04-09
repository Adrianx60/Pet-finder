import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendNotification = async (to: string, subject: string, body: string) => {
  await resend.emails.send({
    from: "noreply@petfinder.com",
    to,
    subject,
    html: `<p>${body}</p>`,
  });
};

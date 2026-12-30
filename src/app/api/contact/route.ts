import nodemailer from "nodemailer";

const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

/** Emails a contact-form message to the portfolio owner through Gmail. */
export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data) return Response.json({ success: false, message: "Invalid request." }, { status: 400 });

  // Hidden field that only bots fill in.
  if (data.botcheck) return Response.json({ success: true });

  const name = clean(data.name, 100).replace(/[\r\n]/g, " ");
  const email = clean(data.email, 150);
  const organization = clean(data.organization, 150);
  const topic = clean(data.topic, 50).replace(/[\r\n]/g, " ");
  const message = clean(data.message, 3000);

  if (!name || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return Response.json({ success: false, message: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio contact form" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `Portfolio: ${topic} from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nFrom: ${organization || "Not given"}\n\n${message}`,
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ success: false, message: "The message couldn't be sent." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Same pattern browsers use for <input type="email">. It allows a single
// address only, so the auto-reply can't be sent to a list of recipients.
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export async function POST(req: Request) {
  const formData = await parseFormData(req);

  if (!formData) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const getFieldValue = parseValue(formData);

  const email = getFieldValue("email");
  const message = getFieldValue("message");
  const firstName = getFieldValue("firstName");
  const lastName = getFieldValue("lastName");
  const phone = getFieldValue("phone");

  if (!EMAIL_PATTERN.test(email) || message === "") {
    return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
  }

  // Verify reCAPTCHA
  try {
    const isHuman = await verifyRecaptcha(
      getFieldValue("g-recaptcha-response")
    );

    if (!isHuman) {
      return NextResponse.json({ error: "reCAPTCHA failed" }, { status: 400 });
    }
  } catch (error) {
    console.error("Error verifying reCAPTCHA:", error);

    return NextResponse.json(
      { error: "reCAPTCHA unavailable" },
      { status: 502 }
    );
  }

  // Configure nodemailer
  const transporter = nodemailer.createTransport({
    host: "smtp.forpsi.com",
    port: 587,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    const fullName = `${firstName} ${lastName}`.trim() || "Neznámý odesílatel";

    // Send email
    await transporter.sendMail({
      from: `"Web formulář" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Nová zpráva od ${fullName}`,
      text: `${message}\n\nEmail: ${email}${phone && `\nTelefon: ${phone}`}`,
    });
  } catch (error) {
    console.error("Error sending email:", error);

    return NextResponse.json({ error: "Sending failed" }, { status: 502 });
  }

  // The enquiry is already delivered, so a failed auto-reply must not be
  // reported as an error: the visitor would send the message again.
  try {
    // Auto-respond
    await transporter.sendMail({
      from: `"Jiří Pospíšil" <${process.env.EMAIL_USER}>`,
      to: email,
      replyTo: process.env.EMAIL_USER,
      subject: "Děkujeme za zprávu",
      text: `
    Dobrý den,
    děkujeme za Vaši zprávu. Ozveme se co nejdříve.

    S pozdravem,
    Jiří Pospíšil
    `,
    });
  } catch (error) {
    console.error("Error sending auto-reply:", error);
  }

  return NextResponse.json({ success: true });
}

// * HELPERS

const parseFormData = async (req: Request) => {
  try {
    return await req.formData();
  } catch {
    return null;
  }
};

const verifyRecaptcha = async (token: string): Promise<boolean> => {
  if (token === "") return false;

  const response = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      body: new URLSearchParams({
        secret: process.env.RECAPTCHA_SECRET_KEY ?? "",
        response: token,
      }),
    }
  );
  const result = await response.json();

  return result.success === true;
};

const parseValue = (formData: FormData) => (key: string) => {
  return formData.get(key)?.toString().trim() ?? "";
};

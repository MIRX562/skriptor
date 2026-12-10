import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  from = "Skriptor <onboarding@resend.dev>",
  react,
}: {
  to: string | string[];
  subject: string;
  from?: string;
  react?: React.ReactElement;
}): Promise<void> {
  const { data, error } = await resend.emails.send({
    from,
    to,
    subject,
    react,
  });

  if (error) {
    throw new Error(`Failed to send email: ${error.message}`);
  }
  if (!data?.id) {
    throw new Error("Resend did not confirm the email submission.");
  }
}

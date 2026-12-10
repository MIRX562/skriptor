import { authClient } from "@/lib/auth-client"; //import the auth client
import { SignUpEmail } from "./schema";

export class VerificationEmailSendError extends Error {
  constructor() {
    super("Verification email could not be sent.");
    this.name = "VerificationEmailSendError";
  }
}

export async function signUpEmail(value: SignUpEmail) {
  const { name, email, password } = value;
  const { data, error } = await authClient.signUp.email({
    email,
    password,
    name,
    callbackURL: "/dashboard",
  });

  if (error) {
    throw new Error(error.message);
  }
  if (!data) {
    throw new Error("Sign-up completed without returning an account.");
  }

  try {
    const { data: emailData, error: emailError } =
      await authClient.sendVerificationEmail({
        email,
        callbackURL: "/dashboard",
      });

    if (emailError) {
      throw emailError;
    }
    if (!emailData?.status) {
      throw new Error("Verification email was not accepted.");
    }
  } catch (error) {
    console.error("Failed to send sign-up verification email:", error);
    throw new VerificationEmailSendError();
  }

  return { success: true as const };
}

import { authClient } from "@/lib/auth-client"; //import the auth client
import { SignUpEmail } from "./schema";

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

  return { success: true as const };
}

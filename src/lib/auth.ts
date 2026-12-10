import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import { sendEmail } from "./email";
import VerificationEmail from "@/features/verify-email/ui/email-template";
import ResetPasswordEmail from "@/features/reset-password/ui/reset-password-email";
import { redis } from "./redis";
import { account, session, user, verification } from "@/db/schema";
import { nextCookies } from "better-auth/next-js";
import { deleteUserData } from "./account-deletion";

export const auth = betterAuth({
  appName: "Skriptor",
  baseURL: process.env.BETTER_AUTH_URL,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user,
      account,
      session,
      verification,
    },
  }),
  trustedOrigins: [process.env.BETTER_AUTH_URL as string, "skriptor://"],
  secondaryStorage: {
    get: async (key) => {
      const value = await redis.get(key);
      return value ? value : null;
    },
    set: async (key, value, ttl) => {
      if (ttl) await redis.set(key, value, "EX", ttl);
      else await redis.set(key, value);
    },
    delete: async (key) => {
      await redis.del(key);
    },
    getAndDelete: async (key) => {
      const value = await redis.get(key);
      if (value !== null) {
        await redis.del(key);
      }
      return value;
    },
    increment: async (key, ttl) => {
      const current = await redis.incr(key);
      if (current === 1 && ttl) {
        await redis.expire(key, ttl);
      }
      return current;
    },
  },
  rateLimit: {
    enabled: true,
    window: 5,
    max: 5,
    storage:"secondary-storage"
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        from: "Skriptor <skriptor@mirx.my.id>",
        to: user.email,
        subject: "Reset your Skriptor password",
        react: ResetPasswordEmail({
          username: user.name,
          resetUrl: url,
          baseUrl: process.env.BETTER_AUTH_URL,
        }),
      });
    },
  },
  emailVerification: {
    sendOnSignUp: false,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail({
        from: "Skriptor <skriptor@mirx.my.id>",
        to: user.email,
        subject: "Verify your email address",
        react: VerificationEmail({
          userEmail: user.email,
          username: user.name,
          verificationUrl: `${url}`,
          baseUrl: process.env.BETTER_AUTH_URL,
        }),
      });
    },
  },
  user: {
    deleteUser: {
      enabled: true,
      beforeDelete: async (accountUser) => {
        await deleteUserData(accountUser.id, accountUser.email);
      },
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  plugins: [nextCookies()],
});

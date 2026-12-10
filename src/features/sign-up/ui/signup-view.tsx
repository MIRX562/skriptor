"use client";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { signUpEmailSchema } from "../model/schema";
import {
  signUpEmail,
  VerificationEmailSendError,
} from "../model/query";
import { useRouter, useSearchParams } from "next/navigation";
import { signInGoogle } from "@/features/sign-in/model/query";
import type { Dictionary } from "@/i18n/dictionaries";
import { AlertCircle } from "lucide-react";

interface SignUpPageProps {
  dict: Dictionary;
}

export default function SignUpPage({ dict }: SignUpPageProps) {
  const form = useForm<z.infer<typeof signUpEmailSchema>>({
    resolver: zodResolver(signUpEmailSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const router = useRouter();
  const searchParams = useSearchParams();
  const isPendingUpload = searchParams.get("pending") === "1";

  async function onSubmit(values: z.infer<typeof signUpEmailSchema>) {
    const signUpPromise = signUpEmail(values);
    toast.promise(signUpPromise, {
      loading: dict.auth.signUp.messages.loading,
      error: (error) =>
        error instanceof VerificationEmailSendError
          ? dict.auth.signUp.messages.emailError
          : dict.auth.signUp.messages.error,
      success: dict.auth.signUp.messages.success,
    });

    try {
      await signUpPromise;
      router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
    } catch (error) {
      if (error instanceof VerificationEmailSendError) {
        router.push(
          `/verify-email?email=${encodeURIComponent(values.email)}&emailError=1`,
        );
        return;
      }
      console.error("Sign-up failed:", error);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">{dict.auth.signUp.title}</CardTitle>
          <CardDescription>{dict.auth.signUp.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 w-full">
          {isPendingUpload && (
            <div className="flex items-start gap-2 rounded-md border border-teal-200 bg-teal-50 px-3 py-2 text-sm text-teal-800 dark:border-teal-900/40 dark:bg-teal-900/20 dark:text-teal-300">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">
                  {dict.auth.signIn.pendingUpload.title}
                </p>
                <p>{dict.auth.signIn.pendingUpload.description}</p>
              </div>
            </div>
          )}
          <Form {...form}>
            <form
              method="post"
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{dict.auth.signUp.name.label}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={dict.auth.signUp.name.placeholder}
                        autoComplete="name"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      {dict.auth.signUp.name.description}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{dict.auth.signUp.email.label}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={dict.auth.signUp.email.placeholder}
                        type="email"
                        autoComplete="username"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      {dict.auth.signUp.email.description}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{dict.auth.signUp.password.label}</FormLabel>
                    <FormControl>
                      <PasswordInput
                        placeholder={dict.auth.signUp.password.placeholder}
                        autoComplete="new-password"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      {dict.auth.signUp.password.description}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                variant="outline"
                className="w-full bg-teal-500 dark:bg-teal-400 text-primary-foreground"
                disabled={form.formState.isSubmitting}
                aria-busy={form.formState.isSubmitting}
              >
                {dict.auth.signUp.submit}
              </Button>
            </form>
          </Form>

          <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
            <span className="relative z-10 bg-background px-4 text-muted-foreground">
              {dict.auth.signUp.divider}
            </span>
          </div>

          <Button
            variant="outline"
            className="w-full bg-teal-500 dark:bg-teal-400 text-primary-foreground"
            onClick={() => signInGoogle()}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path
                d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                fill="currentColor"
              />
            </svg>
            {dict.auth.signUp.googleButton}
          </Button>
          <div className="text-center text-sm">
            {dict.auth.signUp.hasAccount}{" "}
            <Link
              href={isPendingUpload ? "/sign-in?pending=1" : "/sign-in"}
              className="underline underline-offset-4"
            >
              {dict.auth.signUp.signIn}
            </Link>
          </div>
          <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary  ">
            {dict.auth.signIn.tosPrefix}{" "}
            <Link href="/tos">{dict.auth.signIn.tos}</Link>{" "}
            {dict.auth.signIn.and}{" "}
            <Link href="/privacy">{dict.auth.signIn.privacyPolicy}</Link>.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

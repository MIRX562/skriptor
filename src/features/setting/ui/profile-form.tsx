"use client";

import { useRef, useState, type FormEvent } from "react";
import { Card, CardContent } from "@/components/ui/card";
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
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
});

export function ProfileForm() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const deletionDialogRef = useRef<HTMLDialogElement>(null);
  const [deletionConfirmation, setDeletionConfirmation] = useState("");
  const [deletionPassword, setDeletionPassword] = useState("");
  const [deletionError, setDeletionError] = useState<string | null>(null);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    values: {
      name: user?.name || "",
      email: user?.email || "",
    },
  });

  if (!user) return null;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await toast.promise(authClient.updateUser(values), {
        loading: "Updating profile...",
        success: "Profile updated successfully",
        error: (err) => err.message || "Failed to update profile",
      });
    } catch (error) {
      console.error("Profile update error:", error);
    }
  }

  function openDeletionDialog() {
    setDeletionConfirmation("");
    setDeletionPassword("");
    setDeletionError(null);
    deletionDialogRef.current?.showModal();
  }

  async function onDeleteAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (deletionConfirmation !== "DELETE") return;

    setIsDeletingAccount(true);
    setDeletionError(null);

    try {
      const { data, error } = await authClient.deleteUser(
        deletionPassword ? { password: deletionPassword } : {},
      );

      if (error) {
        const message = error.message || "Account deletion failed. Please try again.";
        setDeletionError(message);
        toast.error(message);
        return;
      }

      if (!data?.success || data.message !== "User deleted") {
        const message =
          "Account deletion was not completed. Please try again.";
        setDeletionError(message);
        toast.error(message);
        return;
      }

      window.location.assign("/sign-in");
    } catch (error) {
      console.error("Account deletion failed:", error);
      const message =
        error instanceof Error
          ? error.message
          : "Account deletion could not be completed. Please try again.";
      setDeletionError(message);
      toast.error(message);
    } finally {
      setIsDeletingAccount(false);
    }
  }

  return (
    <div className="space-y-10 p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <Card className="bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/50 rounded-3xl overflow-hidden shadow-sm">
            <CardContent className="p-8">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-8"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-slate-900 dark:text-slate-200">Full Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your name" 
                            {...field} 
                            className="h-12 bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 focus-visible:ring-teal-500 rounded-xl transition-all"
                          />
                        </FormControl>
                        <FormDescription className="text-xs text-slate-500 dark:text-slate-500">
                          This is the name that will be displayed on your profile.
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
                        <FormLabel className="text-sm font-semibold text-slate-900 dark:text-slate-200">Email Address</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="your@email.com" 
                            type="email" 
                            {...field} 
                            className="h-12 bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 focus-visible:ring-teal-500 rounded-xl transition-all"
                          />
                        </FormControl>
                        <FormDescription className="text-xs text-slate-500 dark:text-slate-500">
                          Your primary email address for notifications and sign-in.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting || !form.formState.isDirty}
                    className="w-full h-12 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl shadow-lg shadow-teal-500/20 transition-all active:scale-[0.98]"
                  >
                    {form.formState.isSubmitting ? "Saving..." : "Save Changes"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/50 rounded-3xl overflow-hidden shadow-sm">
            <CardContent className="p-8">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Account Details
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
                    Information about your account.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      User ID
                    </span>
                    <div className="group relative">
                      <code className="block text-xs font-mono bg-slate-100 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 p-3 rounded-xl text-slate-700 dark:text-slate-300 overflow-hidden text-ellipsis whitespace-nowrap">
                        {user.id}
                      </code>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      Created On
                    </span>
                    <p className="text-sm text-slate-900 dark:text-white font-semibold">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      Email Status
                    </span>
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        user.emailVerified 
                          ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20" 
                          : "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-500/20"
                      }`}>
                        {user.emailVerified ? (
                          <>
                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Verified
                          </>
                        ) : (
                          <>
                            <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                            Unverified
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-red-300 bg-red-50/70 dark:border-red-900/60 dark:bg-red-950/20 rounded-3xl overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-red-900 dark:text-red-200">
                Danger zone: delete account
              </h3>
              <p className="text-sm text-red-900/80 dark:text-red-200/80">
                Permanently delete your account, settings, transcriptions, and
                uploaded audio. This action cannot be undone.
              </p>
            </div>
            <Button
              type="button"
              variant="destructive"
              className="h-11 shrink-0 rounded-xl px-6"
              onClick={openDeletionDialog}
            >
              Delete account
            </Button>
          </div>
        </CardContent>
      </Card>

      <dialog
        ref={deletionDialogRef}
        aria-labelledby="delete-account-title"
        aria-describedby="delete-account-description"
        onClose={() => {
          if (!isDeletingAccount) {
            setDeletionConfirmation("");
            setDeletionPassword("");
            setDeletionError(null);
          }
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-red-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-black/60 dark:border-red-900 dark:bg-slate-950 dark:text-slate-100 [&:modal]:overscroll-contain backdrop:overflow-hidden backdrop:overscroll-contain"
      >
        <div className="space-y-5 p-6">
          <div className="space-y-2">
            <h1
              id="delete-account-title"
              className="text-xl font-bold text-red-700 dark:text-red-300"
            >
              Delete your account permanently?
            </h1>
            <p
              id="delete-account-description"
              className="text-sm text-slate-600 dark:text-slate-300"
            >
              Your profile, settings, transcriptions, saved segments, and
              uploaded audio will be deleted. You will be signed out, and this
              cannot be undone.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              If a transcription is still processing or audio storage is
              unavailable, deletion will stop so you can try again.
            </p>
          </div>

          <form
            id="delete-account-form"
            onSubmit={onDeleteAccount}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="delete-account-confirmation">
                Type DELETE to confirm
              </Label>
              <Input
                id="delete-account-confirmation"
                name="confirmation"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={6}
                required
                value={deletionConfirmation}
                onChange={(event) =>
                  setDeletionConfirmation(event.currentTarget.value)
                }
                className="h-12 border-red-300 focus-visible:ring-red-500 dark:border-red-800"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="delete-account-password">
                Current password (optional)
              </Label>
              <Input
                id="delete-account-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={deletionPassword}
                onChange={(event) =>
                  setDeletionPassword(event.currentTarget.value)
                }
                className="h-12"
              />
              <p className="text-xs text-muted-foreground">
                Enter it if you use email and password to sign in. Google users
                can leave this blank; a recent sign-in is still required.
              </p>
            </div>
          </form>

          {deletionError && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {deletionError}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <form method="dialog">
              <Button
                type="submit"
                value="cancel"
                variant="outline"
                autoFocus
                disabled={isDeletingAccount}
                className="h-11 w-full sm:w-auto"
              >
                Keep my account
              </Button>
            </form>
            <Button
              type="submit"
              form="delete-account-form"
              variant="destructive"
              disabled={
                isDeletingAccount || deletionConfirmation !== "DELETE"
              }
              className="h-11 w-full sm:w-auto"
            >
              {isDeletingAccount ? "Deleting account..." : "Delete permanently"}
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

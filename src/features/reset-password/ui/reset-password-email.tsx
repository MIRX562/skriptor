import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { Tailwind } from "@react-email/tailwind";

interface ResetPasswordEmailProps {
  username?: string;
  resetUrl: string;
  baseUrl?: string;
}

export default function ResetPasswordEmail({
  username,
  resetUrl,
  baseUrl = "https://skriptor.mirx.my.id",
}: ResetPasswordEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Reset your Skriptor password</Preview>
      <Tailwind>
        <Body className="bg-slate-50 my-auto mx-auto font-sans">
          <Container className="border border-solid border-slate-200 rounded-lg p-8 my-10 mx-auto max-w-[600px] bg-white">
            <Heading className="text-2xl font-bold text-center text-slate-800 my-6">
              Reset your password
            </Heading>
            <Text className="text-slate-600 mb-6">
              Hello {username || "there"},
            </Text>
            <Text className="text-slate-600 mb-6">
              We received a request to reset the password for your Skriptor
              account. Use the button below to choose a new password. If you did
              not request this, you can ignore this email.
            </Text>
            <Section className="text-center mb-8">
              <Button
                className="bg-teal-600 text-white rounded-md px-6 py-3 font-medium text-sm no-underline"
                href={resetUrl}
              >
                Reset password
              </Button>
            </Section>
            <Text className="text-slate-600 mb-2">
              If the button does not work, open this link:
            </Text>
            <Text className="text-xs text-slate-500 break-all mb-6">
              <Link href={resetUrl} className="text-teal-600 no-underline">
                {resetUrl}
              </Link>
            </Text>
            <Hr className="border-slate-200 my-8" />
            <Text className="text-xs text-slate-500 text-center">
              <Link
                href={new URL("/privacy", baseUrl).toString()}
                className="text-teal-600 no-underline"
              >
                Privacy Policy
              </Link>{" "}
              •{" "}
              <Link
                href={new URL("/tos", baseUrl).toString()}
                className="text-teal-600 no-underline"
              >
                Terms of Service
              </Link>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

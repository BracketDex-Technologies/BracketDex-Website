import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your enquiry has been sent to BracketDex Technologies. Our team will review your requirements and get back to you.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center" id="main-content">
      <h1 className="text-[clamp(2.25rem,5vw,4.5rem)]">Thanks, we’ll take it from here.</h1>
      <p className="max-w-xl text-muted-foreground">Your enquiry has been sent. We’ll review your requirement and get back to you.</p>
      <Link className="btn btn-solid" href="/">Back to BracketDex</Link>
    </main>
  );
}

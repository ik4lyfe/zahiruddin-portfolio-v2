import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "https://zahiruddinzaki.my/privacy" },
};

export default function Privacy() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
      <p className="text-xs uppercase tracking-widest text-gold mb-3">Legal</p>
      <h1 className="font-serif text-4xl md:text-5xl text-navy dark:text-gold mb-8">Privacy Policy</h1>
      <div className="space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed">
        <p>This website does not collect, store, or share personal data. No analytics, no cookies, no tracking.</p>
        <p>If you contact me by email, your message is used only to reply to your enquiry and is not shared with any third party.</p>
        <p>This site is hosted on Cloudflare Pages. Cloudflare may process technical data (IP address, user agent) to deliver requests.</p>
        <p>Contact: <a className="underline" href="mailto:zahey97@gmail.com">zahey97@gmail.com</a></p>
      </div>
    </div>
  );
}

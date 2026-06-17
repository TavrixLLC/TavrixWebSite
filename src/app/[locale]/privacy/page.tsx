export const metadata = { title: "Privacy Policy", description: "Privacy policy for Tavrix LLC website." };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 leading-7 text-slate-700">
      <h1 className="text-4xl font-semibold text-slate-950">Privacy Policy</h1>
      <p className="mt-6">Tavrix LLC collects contact form information only to respond to inquiries and discuss requested services. The website does not require account registration in this first version.</p>
      <h2 className="mt-8 text-2xl font-semibold text-slate-950">Information submitted</h2>
      <p className="mt-3">Contact form submissions may include name, email, optional phone, optional company name, service interest, and message content.</p>
      <h2 className="mt-8 text-2xl font-semibold text-slate-950">Security</h2>
      <p className="mt-3">Do not submit secrets through the contact form. Server-side validation, spam protection, and safe error handling are implemented for production use.</p>
      <h2 className="mt-8 text-2xl font-semibold text-slate-950">Updates</h2>
      <p className="mt-3">This policy should be reviewed by legal counsel before public launch.</p>
    </article>
  );
}

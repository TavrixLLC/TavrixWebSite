import { company } from "@/config/company";

export function SiteJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.baseUrl,
    email: company.email,
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.name,
    url: company.baseUrl,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  );
}

import { siteConfig } from "@/lib/site";

export function ContactLinks() {
  const phone = siteConfig.whatsappNumber.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  return (
    <address className="mt-6 flex flex-col items-start gap-2 text-sm not-italic [overflow-wrap:anywhere] [&_a:hover]:underline">
      <a href={"tel:+" + siteConfig.whatsappNumber}>{phone}</a>
      <a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a>
      <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">{siteConfig.instagramHandle}</a>
      <a href={"https://" + siteConfig.domain + "/"}>{siteConfig.domain}</a>
    </address>
  );
}

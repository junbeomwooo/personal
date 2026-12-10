import Contact from "@/app/components/contact";
import { pageMetadata } from "@/app/lib/seo";

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  return pageMetadata(locale, "contact");
}

export default function page() {
  return (
    <Contact />
  );
}
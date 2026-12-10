import About from "@/app/components/about";
import { pageMetadata } from "@/app/lib/seo";

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  return pageMetadata(locale, "about");
}

export default function page() {
  return (

      <About />

  );
}
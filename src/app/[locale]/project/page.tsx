import Project from "@/app/components/project";
import { pageMetadata } from "@/app/lib/seo";

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  return pageMetadata(locale, "project");
}

export default function page() {
  return (
    <Project />
  );
}
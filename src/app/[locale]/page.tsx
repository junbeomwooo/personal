
import Main from "../components/main";
import { pageMetadata } from "@/app/lib/seo";

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  return pageMetadata(locale, "home");
}

export default function Home() {
  return (
    <div>
      <Main />
    </div>
  );
}

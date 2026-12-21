import { oku } from "@/lib/data";
import { liquid } from "@/lib/liquid";

const { meta } = oku("en/profile/index.html");
export const metadata = { title: meta.title, description: meta.description };

export default function Page() {
  const { body } = oku("en/profile/index.html");
  return <div className="wrap profil-kap" lang="en" dangerouslySetInnerHTML={{ __html: liquid(body) }} />;
}

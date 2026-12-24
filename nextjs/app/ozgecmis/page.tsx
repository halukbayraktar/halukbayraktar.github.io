import { oku } from "@/lib/data";
import { liquid } from "@/lib/liquid";

const { meta } = oku("ozgecmis/index.html");
export const metadata = { title: meta.title, description: meta.description };

export default function Page() {
  const { body } = oku("ozgecmis/index.html");
  return <div className="wrap profil-kap" dangerouslySetInnerHTML={{ __html: liquid(body) }} />;
}

import Hikaye from "@/components/Hikaye";
import { oku } from "@/lib/data";

const { meta } = oku("hikayem/index.html");
export const metadata = { title: meta.title, description: meta.description };

export default function Page() {
  return <Hikaye dosya="hikayem/index.html" />;
}

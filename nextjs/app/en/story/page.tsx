import Hikaye from "@/components/Hikaye";
import { oku } from "@/lib/data";

const { meta } = oku("en/story/index.html");
export const metadata = { title: meta.title, description: meta.description };

export default function Page() {
  return <Hikaye dosya="en/story/index.html" en />;
}

import { SayfaBas } from "@/components/Bits";
import { oku } from "@/lib/data";
import { liquid } from "@/lib/liquid";

export const metadata = { title: "Özgeçmiş", description: "Haluk Bayraktar özgeçmiş" };

export default function Page() {
  const { body } = oku("ozgecmis/index.html");
  const html = liquid(body).replace(/<h1[^>]*>[\s\S]*?<\/h1>/, "");
  return (
    <>
      <SayfaBas ust="Hakkında" baslik="Özgeçmiş" />
      <div className="wrap dar" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}

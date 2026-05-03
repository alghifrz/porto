import Head from "next/head";
import { getMetaDescription, seoCopy, site } from "@/lib/site";

type SeoProps = {
  title?: string;
  description?: string;
};

export function Seo({ title = seoCopy.pageTitle, description }: SeoProps) {
  const fullTitle = `${title} · ${site.shortName}`;
  const desc = description ?? getMetaDescription();

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
  );
}

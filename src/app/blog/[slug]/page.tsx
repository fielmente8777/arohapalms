import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "../../(website)/articles/[slug]/page";
import { decemberDiscoveryPosts } from "../../(website)/articles/[slug]/decemberDiscoveryPosts";

interface Params { params: Promise<{ slug: string }> }

export const dynamicParams = false;

export function generateStaticParams() {
  return decemberDiscoveryPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = decemberDiscoveryPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Blog not found" };
  const url = `https://arohapalms.com/blog/${post.slug}/`;
  return {
    title: post.metaData.title,
    description: post.metaData.description,
    keywords: post.metaData.keyWords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.metaData.title,
      description: post.metaData.description,
      siteName: "Aroha Palms",
      url,
      images: [{ url: new URL(post.bannerImage,"https://arohapalms.com").toString(), alt: post.title }],
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogPage(props: Params) {
  const { slug } = await props.params;
  if (!decemberDiscoveryPosts.some((p) => p.slug === slug)) notFound();
  return ArticlePage(props);
}

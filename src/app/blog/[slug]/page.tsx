
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts } from "@/data/blog/posts";
import BlogArticle from "@/components/sections/BlogArticle";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// Genera las rutas de los artículos existentes
export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// SEO individual para cada artículo
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Artículo no encontrado",
    };
  }

  return {
    title: `${post.title} | Quiropraxia Mauro`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
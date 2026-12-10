
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/data/blog/posts";
import RecentPosts from "./RecentPosts";

type Props = {
  post: BlogPost;
};

function RichText({
  text,
  bold = [],
}: {
  text: string;
  bold?: string[];
}) {
  if (bold.length === 0) return <>{text}</>;

  const escaped = bold
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  if (!escaped.length) return <>{text}</>;

  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) => {
        const isBold = bold.some(
          (word) => word.toLowerCase() === part.toLowerCase()
        );

        return isBold ? (
          <strong key={index} className="font-bold text-[#003652]">
            {part}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </>
  );
}

export default function BlogArticle({ post }: Props) {
  return (
    <main className="w-full bg-white">
      {/* Banner superior */}
      <section className="relative flex min-h-[220px] items-center overflow-hidden bg-[#003652] md:min-h-[300px]">
        <Image
          src={post.coverImage}
          alt={post.coverAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#003652]/65" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-12 md:px-10">
          <span className="text-[12px] font-bold uppercase tracking-wider text-[#A8D88F]">
            {post.category}
          </span>

          <h1 className="mt-3 max-w-[850px] text-3xl font-bold leading-tight text-white md:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-sm text-white/80">
            {post.date}
          </p>
        </div>
      </section>

      {/* Contenido */}
      <section className="px-5 py-12 md:px-10 md:py-16">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">

          {/* Artículo */}
          <article className="min-w-0">
            <Link
              href="/blog"
              className="mb-7 inline-flex text-sm font-semibold text-[#4F9F34] hover:text-[#003652]"
            >
              ← Volver al Blog
            </Link>

            <div className="flex flex-col gap-5">
              {post.content.map((block, index) => {
                switch (block.type) {
                  case "paragraph":
                    return (
                      <p
                        key={index}
                        className="text-[14px] leading-7 text-[#5A5A5A]"
                      >
                        <RichText
                          text={block.text}
                          bold={block.bold}
                        />
                      </p>
                    );

                  case "heading":
                    return (
                      <h2
                        key={index}
                        className="text-xl font-bold leading-snug text-[#003652]"
                      >
                        {block.text}
                      </h2>
                    );

                  case "image":
                    return (
                      <figure key={index} className="my-1">
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px]">
                          <Image
                            src={block.src}
                            alt={block.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 760px"
                            className="object-cover"
                          />
                        </div>

                        {block.caption && (
                          <figcaption className="mt-2 text-xs text-[#888888]">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    );

                  case "quote":
                    return (
                      <blockquote
                        key={index}
                        className="border-l-[3px] border-[#4F9F34] bg-[#F8F9FB] px-6 py-5"
                      >
                        <p className="text-[15px] font-medium leading-7 text-[#003652]">
                          {block.text}
                        </p>

                        {block.author && (
                          <cite className="mt-3 block text-xs not-italic text-[#4F9F34]">
                            Por {block.author}
                          </cite>
                        )}
                      </blockquote>
                    );

                  case "list":
                    return (
                      <ul
                        key={index}
                        className="list-disc space-y-2 pl-6 text-[14px] leading-7 text-[#5A5A5A] marker:text-[#4F9F34]"
                      >
                        {block.items.map((item, itemIndex) => (
                          <li key={itemIndex}>{item}</li>
                        ))}
                      </ul>
                    );

                  default:
                    return null;
                }
              })}
            </div>

            <div className="mt-10 border-t border-[#EAEAEA] pt-5">
              <Link
                href="/blog"
                className="text-sm font-semibold text-[#4F9F34] transition-colors hover:text-[#003652]"
              >
                ← Volver a todas las publicaciones
              </Link>
            </div>
          </article>

          {/* Publicaciones recientes */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <RecentPosts currentSlug={post.slug} />
          </div>
        </div>
      </section>
    </main>
  );
}
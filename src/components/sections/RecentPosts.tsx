
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/data/blog/posts";

type RecentPostsProps = {
  currentSlug: string;
};

export default function RecentPosts({
  currentSlug,
}: RecentPostsProps) {
  const recentPosts = posts
    .filter((post) => post.slug !== currentSlug)
    .slice(0, 3);

  return (
    <aside className="h-fit rounded-[4px] border border-[#EAEAEA] bg-white p-4">
      <h3 className="mb-4 text-[15px] font-bold text-[#003652]">
        Publicaciones recientes
      </h3>

      <div className="flex flex-col gap-4">
        {recentPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex items-center gap-3"
          >
            <div className="relative h-[58px] w-[68px] shrink-0 overflow-hidden rounded-[5px]">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                sizes="68px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex min-w-0 flex-col gap-1">
              <span className="line-clamp-2 text-[12px] font-semibold leading-snug text-[#003652] transition-colors group-hover:text-[#4F9F34]">
                {post.title}
              </span>

              <span className="text-[10px] text-[#888888]">
                {post.date}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
}
import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/blog";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white/60 p-7 transition-colors hover:border-forest/40 hover:bg-white"
    >
      <div className="flex items-center gap-3 text-[0.8125rem] text-ink-soft">
        <span className="rounded-full bg-mint px-3 py-1 font-semibold text-forest-deep">
          {post.category}
        </span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <h3 className="font-display mt-5 text-[1.5rem] leading-[1.2] group-hover:text-forest">
        {post.title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{post.excerpt}</p>
      <p className="mt-6 text-sm font-semibold text-forest">
        Czytaj · {post.readingTime} min
      </p>
    </Link>
  );
}

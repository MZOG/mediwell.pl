import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { PostCard } from "@/components/post-card";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", publishedTime: post.date },
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getAllPosts().filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <article className="pt-12 pb-8 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-forest"
          >
            <ArrowLeft className="size-4" /> Blog
          </Link>
          <div className="mt-10 flex items-center gap-3 text-[0.8125rem] text-ink-soft">
            <span className="rounded-full bg-mint px-3 py-1 font-semibold text-forest-deep">
              {post.category}
            </span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>· {post.readingTime} min czytania</span>
          </div>
          <h1 className="font-display mt-6 text-[2.25rem] leading-[1.08] sm:text-[3.25rem]">
            {post.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-ink">
            {post.excerpt}
          </p>
          <div
            className="prose-mw mt-10 border-t border-line pt-6"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
          </div>
        </Container>
      </article>

      <CtaBand />

      <section className="pb-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Czytaj dalej
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

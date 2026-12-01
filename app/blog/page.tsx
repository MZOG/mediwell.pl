import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { PostCard } from "@/components/post-card";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Praktyczna wiedza o stronach internetowych, widoczności w Google i przepisach dla gabinetów i klinik medycznych.",
};

export default function BlogPage() {
  const [featured, ...rest] = getAllPosts();
  if (!featured) return null;
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Wiedza dla gabinetów"
        lead="Krótko i konkretnie: strony, widoczność w Google, rezerwacje online i przepisy, o których warto pamiętać."
      />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="md:col-span-2 lg:col-span-3 [&_h3]:text-3xl [&_h3]:sm:text-4xl [&_h3]:max-w-3xl [&>a]:bg-white [&>a]:p-9">
              <PostCard post={featured} />
            </div>
            {rest.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

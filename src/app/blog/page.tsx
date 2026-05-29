import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { BlogCard } from "@/components/cards/BlogCard";
import { buildMetadata } from "@/lib/seo";
import { blogCategories, featuredPosts } from "@/lib/content/blog";

export const metadata = buildMetadata({
  title: "Blog",
  description: "Read Little Twin Adventures: twin life, family adventures, baby gear, dog life, books, and recipes.",
  path: "/blog"
});

export default function BlogPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Blog"
          subtitle="Warm, wholesome posts for parents — with room to grow into a full publishing system."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {blogCategories.map((c) => (
            <div
              key={c}
              className="rounded-2xl bg-cream-100 px-4 py-3 text-sm font-semibold text-navyink-900 ring-1 ring-navyink-900/10"
            >
              {c}
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-skysoft-50 p-6 ring-1 ring-navyink-900/10">
          <div className="text-sm font-semibold text-navyink-900">TODO: Blog system</div>
          <p className="mt-2 text-sm leading-relaxed text-navyink-700">
            Add MDX or a CMS later (Sanity, Contentful, etc.). This v1 keeps things clean and ready.
          </p>
          <Link className="mt-3 inline-block text-sm font-semibold text-tealsoft-600 hover:underline" href="/work-with-us">
            Need a content plan? Work with us →
          </Link>
        </div>
      </Container>
    </div>
  );
}


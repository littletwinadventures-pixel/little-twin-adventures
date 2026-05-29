import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata } from "@/lib/seo";
import { featuredPosts } from "@/lib/content/blog";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = featuredPosts.find((p) => p.slug === slug);
  return buildMetadata({
    title: post ? post.title : "Blog Post",
    description: post ? post.excerpt : "A blog post from Little Twin Adventures.",
    path: `/blog/${slug}`
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = featuredPosts.find((p) => p.slug === slug);

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title={post ? post.title : "Coming soon"}
          subtitle={
            post ? (
              <>
                <span className="font-semibold text-navyink-900">{post.category}</span> • {post.dateLabel}
              </>
            ) : (
              "This post is coming soon."
            )
          }
        />

        <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 sm:p-10">
          <div className="space-y-4 text-sm leading-relaxed text-navyink-700 sm:text-base">
            <p>
              TODO: Replace this placeholder with real content. In v2, consider MDX (local content) or a CMS so you can
              publish posts easily.
            </p>
            <p>
              Suggested structure: intro → 3–5 subhead sections → quick tips → gentle CTA (email list / related posts).
            </p>
            <div className="rounded-xl bg-cream-100 px-4 py-3 text-sm text-navyink-900 ring-1 ring-navyink-900/10">
              <span className="font-semibold">SEO-ready:</span> this page already generates per-post metadata placeholders.
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Link className="text-sm font-semibold text-tealsoft-600 hover:underline" href="/blog">
            Back to blog →
          </Link>
        </div>
      </Container>
    </div>
  );
}

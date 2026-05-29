import Link from "next/link";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  dateLabel: string;
};

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block rounded-2xl bg-white p-5 shadow-soft ring-1 ring-navyink-900/10 transition hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-navyink-900 ring-1 ring-navyink-900/10">
          {post.category}
        </div>
        <div className="text-xs text-navyink-700">{post.dateLabel}</div>
      </div>
      <div className="mt-3 font-display text-lg font-semibold">{post.title}</div>
      <div className="mt-2 text-sm leading-relaxed text-navyink-700">{post.excerpt}</div>
      <div className="mt-4 text-sm font-semibold text-tealsoft-600">Read →</div>
    </Link>
  );
}


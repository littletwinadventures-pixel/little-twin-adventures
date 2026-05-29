import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata } from "@/lib/seo";
import { VideoCard, type VideoItem } from "@/components/VideoCard";

export const metadata = buildMetadata({
  title: "Watch",
  description: "Watch Little Twin Adventures: YouTube Shorts, TikTok favorites, family moments, and behind the scenes.",
  path: "/watch"
});

const sections: Array<{ title: string; items: VideoItem[] }> = [
  {
    title: "Latest YouTube Shorts",
    items: [
      { title: "Twin giggles in the kitchen", platform: "YouTube", description: "A quick moment of real life (TODO)." },
      { title: "Bobo vs. the stroller", platform: "YouTube", description: "Silly dog energy (TODO)." }
    ]
  },
  {
    title: "TikTok Favorites",
    items: [
      { title: "Two babies, one snack", platform: "TikTok", description: "Busy parent humor (TODO)." },
      { title: "Churro’s cuddle audit", platform: "TikTok", description: "Lap required. Always (TODO)." }
    ]
  },
  {
    title: "Family Moments",
    items: [{ title: "A calm-ish morning routine", platform: "Instagram", description: "Warm everyday moments (TODO)." }]
  },
  {
    title: "Storybook Behind the Scenes",
    items: [{ title: "Sketches to storytime", platform: "YouTube", description: "How the books come to life (TODO)." }]
  }
];

export default function WatchPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Watch"
          subtitle="A clean space for videos and shorts — quick laughs, warm family moments, and storybook magic."
        />

        <div className="space-y-12">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl font-semibold sm:text-2xl">{s.title}</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {s.items.map((item) => (
                  <VideoCard key={item.title} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}


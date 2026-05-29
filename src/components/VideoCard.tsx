export type VideoItem = {
  title: string;
  platform: "YouTube" | "TikTok" | "Instagram";
  description: string;
};

export function VideoCard({ item }: { item: VideoItem }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-navyink-900/10">
      <div className="flex items-center justify-between gap-3">
        <div className="font-display text-lg font-semibold">{item.title}</div>
        <div className="rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-navyink-900 ring-1 ring-navyink-900/10">
          {item.platform}
        </div>
      </div>
      <div className="mt-2 text-sm leading-relaxed text-navyink-700">{item.description}</div>
      <div className="mt-4 rounded-xl bg-skysoft-50 px-4 py-6 text-center text-sm text-navyink-700 ring-1 ring-navyink-900/10">
        Video embed placeholder (TODO)
      </div>
    </div>
  );
}


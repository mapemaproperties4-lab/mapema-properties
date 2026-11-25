import { getPropertyVideoEmbeds } from "../lib/propertyVideos";

export default function PropertyVideos({ videoLink, listingTitle }) {
  const videos = getPropertyVideoEmbeds(videoLink);
  if (!videos.length) return null;

  return (
    <section className="my-4 w-full bg-white border rounded p-4 md:p-10" aria-labelledby="property-videos-heading">
      <h2 id="property-videos-heading" className="font-bold font-serif text-3xl uppercase mb-1">
        Property Videos
      </h2>
      <div className="h-1 bg-gold w-32 mt-3" />
      <div className="mt-6 space-y-6">
        {videos.map((src, index) => (
          <iframe
            key={src}
            src={src}
            title={`${listingTitle} — video ${index + 1}`}
            className="aspect-video w-full border-0 rounded"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ))}
      </div>
    </section>
  );
}

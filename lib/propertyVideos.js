const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

function youtubeEmbedUrl(value) {
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return null;

    const parts = url.pathname.split("/").filter(Boolean);
    let id;
    if (["youtu.be", "www.youtu.be"].includes(url.hostname)) {
      id = parts[0];
    } else if (YOUTUBE_HOSTS.has(url.hostname)) {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1];
    }

    return /^[\w-]{11}$/.test(id || "")
      ? `https://www.youtube.com/embed/${id}`
      : null;
  } catch {
    return null;
  }
}

function getPropertyVideoEmbeds(videoLink) {
  if (typeof videoLink !== "string") return [];

  // The API separates links with commas; also accept common pasted separators.
  const embeds = videoLink.split(/[,;|\s]+/).map(youtubeEmbedUrl).filter(Boolean);
  return [...new Set(embeds)];
}

module.exports = { getPropertyVideoEmbeds };

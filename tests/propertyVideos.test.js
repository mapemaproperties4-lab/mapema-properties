const assert = require("node:assert/strict");
const { test } = require("node:test");
const { getPropertyVideoEmbeds } = require("../lib/propertyVideos");

const embed = (id) => `https://www.youtube.com/embed/${id}`;

test("renders all three comma-separated videos from the listings API", () => {
  assert.deepEqual(
    getPropertyVideoEmbeds("https://youtu.be/jpbKN-VZQ08,https://youtu.be/OEP6zrNrni8,https://youtu.be/3W8vU_xcNK8"),
    ["jpbKN-VZQ08", "OEP6zrNrni8", "3W8vU_xcNK8"].map(embed)
  );
});

test("supports single videos, watch URLs, Shorts, live and embed URLs", () => {
  for (const url of [
    "https://youtu.be/qxfRkuZV-bc?si=shared",
    "https://www.youtube.com/watch?feature=shared&v=qxfRkuZV-bc",
    "https://m.youtube.com/watch?v=qxfRkuZV-bc",
    "https://youtube.com/shorts/qxfRkuZV-bc?feature=share",
    "https://youtube.com/live/qxfRkuZV-bc",
    "https://www.youtube.com/embed/qxfRkuZV-bc",
    "https://www.youtube-nocookie.com/embed/qxfRkuZV-bc",
  ]) assert.deepEqual(getPropertyVideoEmbeds(url), [embed("qxfRkuZV-bc")]);
});

test("accepts whitespace, pipes and semicolons and ignores empty entries", () => {
  assert.deepEqual(
    getPropertyVideoEmbeds(" , https://youtu.be/jpbKN-VZQ08 | https://youtu.be/OEP6zrNrni8;\r\nhttps://youtu.be/3W8vU_xcNK8, "),
    ["jpbKN-VZQ08", "OEP6zrNrni8", "3W8vU_xcNK8"].map(embed)
  );
});

test("deduplicates the same video across URL formats while preserving order", () => {
  assert.deepEqual(
    getPropertyVideoEmbeds("https://youtu.be/qxfRkuZV-bc,https://youtube.com/watch?v=qxfRkuZV-bc,https://youtu.be/jpbKN-VZQ08"),
    [embed("qxfRkuZV-bc"), embed("jpbKN-VZQ08")]
  );
});

test("handles missing, blank and unexpected API values", () => {
  for (const value of [undefined, null, "", " , ; | \n ", 12, {}, []]) {
    assert.deepEqual(getPropertyVideoEmbeds(value), []);
  }
});

test("ignores invalid links and non-video profiles without losing valid videos", () => {
  assert.deepEqual(getPropertyVideoEmbeds([
    "not-a-url", "https://youtube.com/watch", "https://youtu.be/bad-id",
    "https://www.instagram.com/_mapemaproperties?igsh=profile",
    "https://youtu.be/qxfRkuZV-bc",
  ].join(",")), [embed("qxfRkuZV-bc")]);
});

test("rejects unsafe protocols, lookalike hosts, and invalid video IDs", () => {
  for (const url of [
    "javascript:alert(1)", "ftp://youtu.be/qxfRkuZV-bc",
    "https://youtube.com.evil.example/watch?v=qxfRkuZV-bc",
    "https://youtube.com@evil.example/watch?v=qxfRkuZV-bc",
    "https://evil.example/embed/qxfRkuZV-bc",
    "https://youtube.com/watch?v=%3Cscript%3E",
  ]) assert.deepEqual(getPropertyVideoEmbeds(url), []);
});

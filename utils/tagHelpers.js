export function buildTagOptions(posts) {
  const tags = new Set();

  posts.forEach((post) => {
    if (!post?.tag_list) return;

    const list = String(post.tag_list)
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    list.forEach((tag) => tags.add(tag));
  });

  return ["All", ...Array.from(tags).sort((a, b) => a.localeCompare(b))];
}
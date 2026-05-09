import { useEffect, useState, useMemo } from "react";
import { formatDateTime } from "@/utils/formatDateTime";
import PostCard from "@/components/PostCard";
import SearchAndFiltersPanel from "@/components/SearchAndFiltersPanel";
import { fetchDevToPosts } from "@/utils/devtoApi";
import { buildTagOptions } from "@/utils/tagHelpers";

/*
  - Demonstrates Static Site Generation (SSG)
  - Data is fetched at build time using getStaticProps
  - Uses the Dev.to public API for real blog posts
  - UI upgrades:
    - Collapsible Search & Filters panel
    - Search by title/description/author
    - Tag filtering (from tag_list)
*/

export async function getStaticProps() {
  try {
    const fetchStart = Date.now();
    const posts = await fetchDevToPosts(12, 7);
    const fetchDurationsMs = Date.now() - fetchStart;
    
    return {
      props: {
        posts,
        builtAt: new Date().toISOString(),
        fetchDurationsMs,
        errorMessage: "",
      },
    };
  } catch (error) {
    return {
      props: {
        posts: [],
        builtAt: new Date().toISOString(),
        fetchDurationsMs: null,
        errorMessage: error.message || "Unable to load posts.",
      },
    };
  }
}

export default function SsgPage({ posts, builtAt, fetchDurationsMs, errorMessage }) {
  const [renderedAt, setRenderedAt] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  useEffect(() => {
    setRenderedAt(new Date().toISOString());
  }, []);

  const tagOptions = useMemo(() => buildTagOptions(posts), [posts]);

  const filteredPosts = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return posts.filter((post) => {
      const title = (post.title || "").toLowerCase();
      const description = (post.description || "").toLowerCase();
      const author = (post.user?.name || "").toLowerCase();

      const matchesSearch =
        !query ||
        title.includes(query) ||
        description.includes(query) ||
        author.includes(query);

      const matchesTag =
        activeTag === "All" ||
        String(post.tag_list || "")
          .split(",")
          .map((tag) => tag.trim())
          .includes(activeTag);

      return matchesSearch && matchesTag;
    });
  }, [posts, searchText, activeTag]);

  // If someone changes filters, show the panel open
  useEffect(() => {
    if (searchText || activeTag !== "All") {
      setShowFilters(true);
    }
  }, [searchText, activeTag]);

  return (
    <section className="stack">
      <div className="card">
        <h1>
          SSG
          <span className="badge badgeSSG">Static Generation</span>
        </h1>

        <p className="postContent">
          This page uses <code>getStaticProps</code>, so the data is fetched at build time.
        </p>

        <p className="postContent">
          <strong>Built at:</strong> {formatDateTime(builtAt)}
        </p>

        <p className="postContent">
          <strong>Rendered in browser:</strong> {formatDateTime(renderedAt)}
        </p>
      
        <p className="postContent">
          <strong>Fetch time:</strong> {fetchDurationsMs === null ? "N/A" : `${fetchDurationsMs} ms`}
          <span className="badge badgeSSG badgeSolo">Data fetched at build time</span>
        </p>
      </div>

      {errorMessage ? (
        <div className="card">
          <h2>Unable to load posts</h2>

          <p className="postContent">{errorMessage}</p>
        </div>
      ) : (
        <>
          <SearchAndFiltersPanel
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters((current) => !current)}
            searchText={searchText}
            onSearchTextChange={setSearchText}
            activeTag={activeTag}
            onActiveTagChange={setActiveTag}
            tagOptions={tagOptions}
          /> 

          <p className="postContent postCount">
            Showing <strong>{filteredPosts.length}</strong> post(s)
          </p>        

          <ul className="postList stack">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
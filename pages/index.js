import Link from "next/link";

/*
  - Home page for the Next.js rendering demo
  - Explains what the project demonstrates (SSG vs SSR)
*/

export default function Home() {
  return (
    <section className="stack">
      <div className="card">
        <h1>Home</h1>
        <p className="postContent">
          This project demonstrates how Next.js can render the same type of content in different ways:
          Static Site Generation (SSG) and Server-Side Rendering (SSR).
        </p>

        <Link className="actionLink" href="/ssg">
          View SSG Example →
        </Link>

        <Link className="actionLink" href="/ssr">
          View SSR Example →
        </Link>
      </div>

      <div className="card">
        <h2>What this app demonstrates</h2>
        <ul className="postContent">
          <li>
            <strong>SSG</strong> fetches data at build time using <code>getStaticProps</code>
          </li>

          <li>
            <strong>SSR</strong> fetches data on every request using <code>getServerSideProps</code>
          </li>

          <li>
            Both pages fetch real articles from the Dev.to public API so performance and behavior can be compared.
          </li>
        </ul>
      </div>

      <div className="card">
        <h2>How to use it</h2>
        <p className="postContent">
          Use the navigation at the top to open the SSG and SSR pages. Refresh each page and compare timestamps
          to see when the data is generated (build time vs request time).
        </p>
      </div>

      <div className="card">
        <h2>How to compare SSG vs SSR</h2>

        <ul className="postContent">
          <li>
            Open <strong>/ssg</strong> and refresh: the <strong>Built at</strong> times should stay the same in production.
          </li>

          <li>
            Open <strong>/ssr</strong> and refresh: the <strong>Requested at</strong> time should change every refresh.
          </li>

          <li>
            Both pages display real Dev.to posts so the content is comparable.
          </li>
        </ul>
      </div>
    </section>
  );
}

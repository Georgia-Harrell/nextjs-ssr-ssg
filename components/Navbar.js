import Link from "next/link";
import { useRouter } from "next/router";

/*
  Provides navigation between the demo pages:
  - Home
  - Static Site Generation (SSG)
  - Server Side Rendering (SSR)
  - Uses Next.js <Link> for client-side navigation
*/

export default function Navbar() {
  const router = useRouter();
  
  function getActiveClass(path) {
    return router.pathname === path ? "active" : "";
  }

  return (
    <nav className="nav" aria-label="Primary">
      <Link className={getActiveClass("/")} href="/">Home</Link>
      <Link className={getActiveClass("/ssg")} href="/ssg">SSG</Link>
      <Link className={getActiveClass("/ssr")} href="/ssr">SSR</Link>
    </nav>
  );
}
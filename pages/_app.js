import "../styles/globals.css";
import styles from "../styles/App.css";
import Navbar from "../components/Navbar";

export default function App({ Component, pageProps }) {
  return (
    <div className="app">
      <Navbar />
      <main>
        <div className="page">
          <Component {...pageProps} />
        </div>
      </main>
    </div>
  );
}

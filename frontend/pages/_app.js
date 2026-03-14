import "../styles/globals.css";
import { LanguageProvider } from "../context/language";

export default function App({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <Component {...pageProps} />
    </LanguageProvider>
  );
}

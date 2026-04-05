import "../styles/globals.css";
import { Montserrat } from "next/font/google";
import { LanguageProvider } from "../context/language";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <div className={montserrat.className}>
        <Component {...pageProps} />
      </div>
    </LanguageProvider>
  );
}

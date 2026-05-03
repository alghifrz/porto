import type { AppProps } from "next/app";
import { Montserrat } from "next/font/google";
import "@/styles/globals.css";
import { Shell } from "@/components/layout/Shell";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${montserrat.variable} font-sans`}>
      <Shell>
        <Component {...pageProps} />
      </Shell>
    </div>
  );
}

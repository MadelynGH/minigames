import { Montserrat } from "next/font/google";
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Minigames"
};

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800"]
});

export default function RootLayout({ children }) {
  return (
    <html>
      <body className={montserrat.className}>
        <Link href="/" style={{
          position: "fixed",
          top: "20px",
          left: "30px",
          fontSize: "2em",
          textDecoration: "none",
          color: "navy"
        }} className="standardHover">⌂</Link>
        <h1>Minigames</h1>
        {children}
      </body>
    </html>
  );
}
import { Montserrat } from "next/font/google";
import "./globals.css";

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
        <h1>Minigames</h1>
        {children}
      </body>
    </html>
  );
}
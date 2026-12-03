import "./globals.css";
export const metadata = { title: "Taroni: Read. Write. Listen." };
export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}
    <nav className="tabs"><a href="/">Home</a><a href="/library">Library</a><a href="/fairy">Fairy</a><a href="/wishes">Wishes</a><a href="/coins">Coins</a></nav>
  </body></html>);
}

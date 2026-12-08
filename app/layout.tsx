import Link from "next/link";
import "./globals.css";

function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="flex h-18 items-center justify-between bg-neutral-800 px-6 text-white">
          <Link href="/" className="text-xl font-bold">
            Blog
          </Link>
          <Link href="/contact" className="text-xl font-bold">
            お問い合わせ
          </Link>
        </header>
        { children }
      </body>
    </html>
  );
}

export default RootLayout;

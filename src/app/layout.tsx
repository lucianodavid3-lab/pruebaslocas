import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header>
          <nav style={{ display: "flex", gap: 16, padding: 12 }}>
            <Link href="/">Inicio</Link>
            <Link href="/cps">Buscador CP</Link>
            <Link href="/zonas">Zonas</Link>
            <Link href="/login">Login</Link>
          </nav>
        </header>
        <main style={{ padding: 16 }}>{children}</main>
      </body>
    </html>
  );
}

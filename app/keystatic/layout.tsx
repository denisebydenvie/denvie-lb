// The admin is its own root layout: no site header, footer or scroll motion around it.
import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = { title: "Edit the shop", robots: { index: false } };

export default function Layout() {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}

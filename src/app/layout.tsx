
import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "@/resources/custom.css";

import type { Viewport } from "next";
import classNames from "classnames";
import { Providers } from "@/components";
import { fonts, style, dataStyle } from "@/resources";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="light"
      data-brand={style.brand}
      data-accent={style.accent}
      data-neutral={style.neutral}
      data-solid={style.solid}
      data-solid-style={style.solidStyle}
      data-border={style.border}
      data-surface={style.surface}
      data-transition={style.transition}
      data-scaling={style.scaling}
      data-viz-style={dataStyle.variant}
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable,
      )}
    >
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#F7F5EF",
          color: "#34483F",
          fontFamily: "var(--font-body), sans-serif",
        }}
      >
        <Providers>
          {children}

          <footer
            style={{
              textAlign: "center",
              padding: "32px 16px",
              marginTop: "24px",
              borderTop: "1px solid #D5DED3",
              color: "#65736B",
              fontSize: "13px",
            }}
          >
            © {new Date().getFullYear()} Mansi Somani
          </footer>
        </Providers>
      </body>
    </html>
  );
}

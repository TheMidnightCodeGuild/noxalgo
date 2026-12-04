import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#000000" />
        <meta
          name="description"
          content="Professional web development, e-commerce, and AI & automation services. Transform your digital presence with our cutting-edge technology solutions."
        />
        <meta
          name="keywords"
          content="web development, e-commerce, AI, automation, digital solutions"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Professional Web Development Services"
        />
        <meta
          property="og:description"
          content="Transform your digital presence with our cutting-edge web development solutions."
        />
        <link rel="canonical" href="https://www.noxalgo.in" />
        <link rel="icon" href="/footerlogo.ico" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

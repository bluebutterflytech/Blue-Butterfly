import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Blue Butterfly — Premium Fashion Brand. Shop T-Shirts, Hoodies, Shirts & more." />
        <meta name="theme-color" content="#0c0c0e" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><path d='M20 20 C12 10, 2 14, 4 20 C2 26, 12 30, 20 20Z' fill='%23c8a96e'/><path d='M20 20 C28 10, 38 14, 36 20 C38 26, 28 30, 20 20Z' fill='%23e8c98a'/><circle cx='20' cy='18' r='3' fill='%232dd4bf'/></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700;900&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

import { LocationWrapper } from '@/context/location';
import Head from 'next/head';
import '../styles/global.css';

export default function App ({ Component, pageProps }) {
  return (
    <div>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1 maximum-scale=1"
        />
      </Head>
      <LocationWrapper>
        <Component {...pageProps} />
      </LocationWrapper>
    </div>
  );
}

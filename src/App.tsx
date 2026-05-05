import { Layout } from '@/components/Layout';
import { Cursor } from '@/components/Cursor';
import { Hero } from '@/sections/Hero';
import { MarqueeBanner } from '@/sections/MarqueeBanner';
import { Services } from '@/sections/Services';
import { Work } from '@/sections/Work';
import { Stats } from '@/sections/Stats';
import { Studio } from '@/sections/Studio';
import { Cta } from '@/sections/Cta';

export default function App() {
  return (
    <>
      <Cursor />
      <Layout>
        <Hero />
        <MarqueeBanner />
        <Services />
        <Work />
        <Stats />
        <Studio />
        <Cta />
      </Layout>
    </>
  );
}

import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import { Redirect }from '@docusaurus/router';
import styles from './index.module.css';

/*
 * TODO: Once the wiki is more filled out, we can put it back to '/' and maybe put cards that point to:
 * Playing mods, Setup, First Mods, Wiki, Common Issues*
 * And also link to github repo and the modding discord
function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/Setup/getting-started">
            Getting Started
          </Link>
        </div>
      </div>
    </header>
  );
}*/

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Redirect to="/Setup/getting-started" />
    /*
    <Layout
      title={siteConfig.title}
      description="Your 1 stop shop to modding ULTRAKILL">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>*/
  );
}

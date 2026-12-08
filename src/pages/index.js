import React from 'react';
import Layout from '@theme/Layout';

import BusinessCard from '@site/src/components/BusinessCard';

/**
 * The root landing page is Herbert Yang's business card.
 *
 * This keeps the simplest URL (/), which is what gets shared on WeChat, on the
 * mobile-friendly card layout. The professional bio lives at /docs/about/herbert-yang/.
 */
export default function Home() {
  return (
    <Layout description="Herbert Yang - writer, builder, investor">
      <BusinessCard newsletterSource="home" />
    </Layout>
  );
}

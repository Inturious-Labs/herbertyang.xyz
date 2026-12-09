import React from 'react';
import Head from '@docusaurus/Head';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import DocItemMetadata from '@theme-original/DocItem/Metadata';

function FamilyMetadata({title, description, keywords, image}) {
  const {withBaseUrl} = useBaseUrlUtils();
  const pageImage = image ? withBaseUrl(image, {absolute: true}) : undefined;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
      </Head>
      {description && (
        <Head>
          <meta name="description" content={description} />
          <meta property="og:description" content={description} />
        </Head>
      )}
      {keywords && (
        <Head>
          <meta
            name="keywords"
            content={
              Array.isArray(keywords) ? keywords.join(',') : keywords
            }
          />
        </Head>
      )}
      {pageImage && (
        <Head>
          <meta property="og:image" content={pageImage} />
          <meta name="twitter:image" content={pageImage} />
        </Head>
      )}
    </>
  );
}

export default function DocItemMetadataWrapper(props) {
  const {metadata, frontMatter, assets} = useDoc();
  const permalink = metadata.permalink;
  const isFamilyPage =
    permalink.startsWith('/docs/about/') &&
    !permalink.startsWith('/docs/about/herbert-yang/');

  if (!isFamilyPage) {
    return <DocItemMetadata {...props} />;
  }

  return (
    <FamilyMetadata
      title={metadata.title}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
  );
}

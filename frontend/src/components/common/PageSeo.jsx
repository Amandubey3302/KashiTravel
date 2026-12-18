import { useLayoutEffect } from 'react';
import { useLocation, useMatch } from 'react-router-dom';
import { getPageSeo, getSeoTags } from '../../seo';

export default function PageSeo({ seo }) {
  const { pathname, search } = useLocation();
  const isPackageDetail = Boolean(useMatch('/packages/:slug'));
  const isBlogPost = Boolean(useMatch('/blog/:slug'));

  useLayoutEffect(() => {
    if ((isPackageDetail || isBlogPost) && !seo) return;
    const tags = getSeoTags(seo ?? getPageSeo(pathname, search), true);
    document.head.querySelectorAll('[data-page-seo]').forEach((node) => node.remove());
    const elements = tags.map(([tag, attributes, content]) => {
      const element = document.createElement(tag);
      element.setAttribute('data-page-seo', '');
      for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
      if (content) element.textContent = content;
      return element;
    });
    document.head.append(...elements);
    return () => elements.forEach((element) => element.remove());
  }, [isBlogPost, isPackageDetail, pathname, search, seo]);

  return null;
}

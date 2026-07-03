import { Helmet } from 'react-helmet-async';

export function PageMeta({ title, description }) {
  return (
    <Helmet>
      <title>{title ? `${title} | Marriage Bureau` : 'Marriage Bureau'}</title>
      {description ? <meta name="description" content={description} /> : null}
    </Helmet>
  );
}

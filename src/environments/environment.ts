import site from './site.json';

/** Production build (`ng build`). Only approved content is ever shown, in every build. */
export const environment = {
  production: true,
  /** Production domain, e.g. "https://www.example.in". Set in site.json — never guessed. */
  siteUrl: site.siteUrl,
};

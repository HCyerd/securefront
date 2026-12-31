import { siteUrl, services, articles } from "./content";
export default function sitemap() {
  return [
    {url: siteUrl + "/", changeFrequency: "weekly", priority: 1},
    {url: siteUrl + "/capability.html", changeFrequency: "monthly", priority: .7},
    ...services.map(s => ({url: siteUrl + "/services/" + s.slug, changeFrequency: "monthly", priority: .9})),
    ...articles.map(a => ({url: siteUrl + "/insights/" + a.slug, changeFrequency: "monthly", priority: .7})),
  ];
}

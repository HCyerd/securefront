import { notFound } from "next/navigation";
import Inside from "../../inside";
import { articles, findArticle, findService } from "../../content";

export function generateStaticParams() { return articles.map(({slug}) => ({slug})); }
export const dynamicParams = false;
export async function generateMetadata({params}) {
  const a = findArticle((await params).slug);
  if (!a) return {};
  return { title: a.title + " | SecureFront Insights", description: a.description, alternates: {canonical: "/insights/" + a.slug}, openGraph: {title: a.title, description: a.description, url: "/insights/" + a.slug, type:"article"} };
}
export default async function ArticlePage({params}) {
  const a = findArticle((await params).slug);
  if (!a) notFound();
  const service = findService(a.service);
  return <Inside label={"SECUREFRONT INSIGHTS · " + a.category.toUpperCase()} title={a.title} description={a.description} interest={a.interest}>
    <article><p className="inside-byline">SecureFront Insights • 31 December 2026</p>
      <p>{a.intro}</p><h2>{a.heading}</h2><ol>{a.items.map(item => <li key={item}>{item}</li>)}</ol><p>{a.closing}</p>
      <h2>Sources</h2><ul>{a.sourceLinks.map(([label,url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
      {service && <p>Explore our <a href={"/services/"+service.slug}>{service.title}</a>.</p>}
    </article>
  </Inside>;
}

import { notFound } from "next/navigation";
import Inside from "../../inside";
import { articles, findService } from "../../content";
import { getPublishedArticle, articleDate, articleShareUrl } from "../../cms";

export const revalidate=60;
export const dynamicParams=true;
export function generateStaticParams() { return articles.map(({slug}) => ({slug})); }
export async function generateMetadata({params}) {
  const a=await getPublishedArticle((await params).slug);
  if(!a)return {};
  return {title:a.title+" | SecureFront Insights",description:a.description,alternates:{canonical:"/insights/"+a.slug},openGraph:{title:a.title,description:a.description,url:"/insights/"+a.slug,type:"article"}};
}

function ArticleBody({article:a}){
  if(!a.fromCms)return <><p>{a.intro}</p><h2>{a.heading}</h2><ol>{a.items.map(item=><li key={item}>{item}</li>)}</ol><p>{a.closing}</p></>;
  // Plain text is intentionally rendered through React, never raw HTML.
  const paragraphs=a.body.split(/\n\s*\n/).filter(Boolean);
  return <>{paragraphs.map((p,i)=><p className="cms-paragraph" key={i}>{p}</p>)}</>;
}
export default async function ArticlePage({params}) {
  const a=await getPublishedArticle((await params).slug);
  if(!a)notFound();
  const service=findService(a.service);
  return <Inside label={"SECUREFRONT INSIGHTS · "+a.category.toUpperCase()} title={a.title} description={a.description} interest={a.interest}>
    <article><p className="inside-byline">{a.author}{articleDate(a)?" • "+articleDate(a):""}</p>
      <ArticleBody article={a}/>
      {a.sourceLinks.length>0&&<><h2>Sources</h2><ul>{a.sourceLinks.map(([label,url],i)=><li key={i}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul></>}
      {service&&<p>Explore our <a href={"/services/"+service.slug}>{service.title}</a>.</p>}
      <div className="article-actions"><a className="button navy" href={articleShareUrl(a)} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a><a className="text-link" href="/insights">All insights</a></div>
    </article>
  </Inside>;
}

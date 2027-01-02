import Inside from "../inside";
import { getPublishedArticles, articleDate } from "../cms";

export const revalidate=60;
export const metadata={
  title:"Insights & Publications | SecureFront Kenya",
  description:"Explore SecureFront research and practical insights on brand protection, due diligence, investigations, security and financial crime.",
  alternates:{canonical:"/insights"},
};
export default async function InsightsPage({searchParams}){
  const params=await searchParams;
  const items=await getPublishedArticles();
  const query=typeof params?.q==="string"?params.q.trim().slice(0,150):"";
  const category=typeof params?.category==="string"?params.category.trim().slice(0,100):"";
  const categories=[...new Set(items.map(a=>a.category))].sort();
  const lower=query.toLowerCase();
  const selected=items.filter(a=>(!category||a.category===category)&&(!lower||[a.title,a.description,a.category,a.author].join(" ").toLowerCase().includes(lower)));
  return <Inside label="SECUREFRONT INSIGHTS" title="Insights & Publications" description="Practical perspectives and evidence-backed guidance for businesses, institutions and professional teams in Kenya and East Africa." interest="General enquiry">
    <form className="insights-search" action="/insights" method="GET"><label>Search articles<input type="search" name="q" defaultValue={query} placeholder="Search topics"/></label><label>Category<select name="category" defaultValue={category}><option value="">All categories</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></label><button type="submit" className="button navy">Search</button></form>
    <p className="inside-byline">{selected.length} {selected.length===1?"article":"articles"}</p>
    {selected.length===0?<p>No matching insights. <a href="/insights">View all articles.</a></p>:<div className="insights-list">{selected.map(a=><article className="insights-list-card" key={a.slug}><p className="tag">{a.category}</p><h2><a href={"/insights/"+a.slug}>{a.title}</a></h2><p>{a.description}</p><p className="inside-byline">{a.author}{articleDate(a)?" • "+articleDate(a):""}</p><a className="text-link" href={"/insights/"+a.slug}>Read article <span>+</span></a></article>)}</div>}
  </Inside>;
}

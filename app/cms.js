import { cache } from "react";
import { articles as baseline, services } from "./content.js";

const maxPages = 10;
const pageSize = 100;
const serviceSlugs = new Set(services.map(s => s.slug));
const clean = (v, limit=500) => typeof v === "string" ? v.trim().slice(0,limit) : "";
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const validWebUrl = value => {
  try { const url = new URL(value); return url.protocol === "https:" || url.protocol === "http:" ? url : null; } catch { return null; }
};

export function normalizeArticle(entry) {
  const f = entry?.fields || {};
  const slug = clean(f.slug,100);
  const title = clean(f.title,200);
  const description = clean(f.summary,400);
  const category = clean(f.category,100);
  const body = clean(f.body,30000);
  if (!validSlug.test(slug) || !title || !description || !category || !body) return null;
  const service = serviceSlugs.has(f.relatedService) ? f.relatedService : "";
  const selected = services.find(s => s.slug === service);
  const publicationDate = clean(f.publicationDate,45);
  const date = publicationDate && Number.isFinite(Date.parse(publicationDate)) ? publicationDate : clean(entry?.sys?.firstPublishedAt,45);
  const sourceLinks = (Array.isArray(f.sourceLinks) ? f.sourceLinks : []).slice(0,30).flatMap(value => {
    const url = validWebUrl(value);
    return url ? [[url.hostname.replace(/^www\./,""),url.href]] : [];
  });
  return {
    slug,title,description,category,body,
    author:clean(f.author,100)||"SecureFront Insights",
    date:date||"",
    sourceLinks,service,
    interest:selected?.interest||"General enquiry",
    fromCms:true,
  };
}

export async function fetchDeliveryArticles({space,token,environment="master",fetcher=fetch}) {
  if (!space || !token) return [];
  const results = [];
  for (let page = 0; page < maxPages; page++) {
    const url = new URL("https://cdn.contentful.com/spaces/"+encodeURIComponent(space)+"/environments/"+encodeURIComponent(environment)+"/entries");
    url.searchParams.set("content_type","securefrontArticle");
    url.searchParams.set("order","-fields.publicationDate");
    url.searchParams.set("limit",String(pageSize));
    url.searchParams.set("skip",String(page*pageSize));
    const response = await fetcher(url, {
      headers:{Authorization:"Bearer "+token},
      next:{revalidate:60},
      signal:AbortSignal.timeout(7000),
    });
    if (!response.ok) { const error = new Error("Contentful delivery failed"); error.deliveryStatus = response.status; throw error; }
    const data=await response.json();
    if(!Array.isArray(data.items))throw new Error("Invalid Contentful response");
    results.push(...data.items.map(normalizeArticle).filter(Boolean));
    if(data.items.length < pageSize || (Number.isFinite(data.total) && (page+1)*pageSize >= data.total)) break;
  }
  return results;
}

export function mergeArticles(cmsArticles, originals=baseline) {
  const all = new Map(originals.map(a=>[a.slug,{...a,author:"SecureFront Insights",date:"2026-12-31"}]));
  for(const a of cmsArticles) all.set(a.slug,a);
  return [...all.values()].sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0));
}

export const getPublishedArticles=cache(async()=>{
  const space=process.env.CONTENTFUL_SPACE_ID;
  const token=process.env.CONTENTFUL_DELIVERY_TOKEN;
  if(!space||!token)return mergeArticles([]);
  try{
    const records=await fetchDeliveryArticles({space,token,environment:process.env.CONTENTFUL_ENVIRONMENT||"master"});
    return mergeArticles(records);
  }catch(error){
    // Existing, published baseline content remains available during a CMS outage.
    // Do not log credentials or responses.
    const status = Number.isInteger(error?.deliveryStatus) ? "HTTP "+error.deliveryStatus : "request or response failure";
    console.warn("SecureFront CMS delivery unavailable ("+status+"); serving baseline articles.");
    return mergeArticles([]);
  }
});
export async function getPublishedArticle(slug){return (await getPublishedArticles()).find(a=>a.slug===slug);}
export function articleDate(a){
 if(!a.date||!Number.isFinite(Date.parse(a.date)))return "";
 return new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(a.date));
}
export function articleShareUrl(a){
 const url="https://www.securefront.co.ke/insights/"+a.slug;
 return "https://wa.me/?text="+encodeURIComponent(a.title+"\n"+url);
}

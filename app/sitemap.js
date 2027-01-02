import {siteUrl,services} from "./content";
import {getPublishedArticles} from "./cms";
export const revalidate=60;
export default async function sitemap(){
 const articles=await getPublishedArticles();
 return [
  {url:siteUrl+"/",changeFrequency:"weekly",priority:1},
  {url:siteUrl+"/capability.html",changeFrequency:"monthly",priority:.7},
  {url:siteUrl+"/insights",changeFrequency:"weekly",priority:.8},
  ...services.map(s=>({url:siteUrl+"/services/"+s.slug,changeFrequency:"monthly",priority:.9})),
  ...articles.map(a=>({url:siteUrl+"/insights/"+a.slug,changeFrequency:"monthly",priority:.7})),
 ];
}

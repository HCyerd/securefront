# SecureFront CMS connection

This integration preserves the published baseline articles and site features. It adds an Insights directory, search, categories, individual articles, WhatsApp share links and automatic retrieval of published Contentful content.

1. In your company-owned Contentful space, use the article model in content-model.json, with the exact content type and field IDs. Publish the content type. The body is plain text with paragraphs separated by blank lines. Use source URL list, publication date and the author attribution authorised for the business.
2. Generate a Content Delivery API key for the chosen space and environment. Do not use a Content Management or Preview API token for the public website. Configure CONTENTFUL_SPACE_ID, CONTENTFUL_DELIVERY_TOKEN and optionally CONTENTFUL_ENVIRONMENT (master by default) as server-side environment variables in the company-owned Netlify project (Manage → Keys and secrets, for Builds and Functions). Do not paste tokens into chat, source control, screenshots or NEXT_PUBLIC variables.
3. Keep the Netlify test website private and deploy this update first, verify the existing website and all baseline article URLs, then publish an approved test article from Contentful. Confirm it appears on the Insights listing and at its own URL within the normal 60-second revalidation period (a cache may serve an older page until a new request).
4. Unpublished drafts are not fetched. No Contentful credentials are required to build the fallback website. If the CMS is unavailable, static baseline articles remain available. A CMS article with the same slug replaces the baseline article while published; the original fallback remains until editorial migration is explicitly enabled in a separate change. The author must keep source links and copyright/approval requirements in mind.

No changes to email or DNS are required.

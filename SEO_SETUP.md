# Google Search and local discovery setup

## Publish the production build

1. Run `npm run lint` and `npm run build` with Node.js 22.12 or newer. The build prerenders the React homepage and writes the JSON-LD into `dist/index.html`. Publish the contents of `dist/` to the existing static host.
2. Serve `https://masumdev.in/` as the preferred homepage. Redirect HTTP and any configured www alias to the HTTPS non-www URL. Serve missing URLs with a 404 status. The homepage, `/robots.txt`, `/sitemap.xml`, and social preview image should each return HTTP 200.
3. Check the published page source for the Chanchal services, FAQs, canonical link, and JSON-LD. Confirm any host-level `X-Robots-Tag` permits indexing. Test the phone, email, WhatsApp, and contact form on a phone. The form prepares an inquiry for the visitor to send.
4. Validate the published markup with Schema Markup Validator and check Google feature eligibility separately with Rich Results Test. The business location is given at locality and PIN-code level to preserve residential privacy. The FAQs are visible on the page. [Schema Markup Validator](https://validator.schema.org/) · [Rich Results Test](https://search.google.com/test/rich-results) · [Google Local Business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)

## Verify ownership and submit the sitemap

1. Open Search Console and add a **Domain** property for `masumdev.in`. Copy the TXT verification record from Google into the domain's DNS settings, then verify ownership. Keep the verification record in DNS. [Verify ownership](https://support.google.com/webmasters/answer/9008080)
2. Open **Sitemaps** and submit `https://masumdev.in/sitemap.xml`. Confirm Google can fetch it and that it lists the HTTPS homepage. Service and FAQ links are sections of that page and share its canonical URL. [Manage sitemaps](https://support.google.com/webmasters/answer/7451001)
3. Open **URL Inspection** for `https://masumdev.in/`. Use **Test live URL** and check crawl access, indexability, and the rendered page. Request indexing once after publishing. When Google has processed the page, check the Google-selected canonical and the Page indexing report. Crawl and indexing timing is controlled by Google. [URL Inspection](https://support.google.com/webmasters/answer/9012289) · [Request a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

## Set up a service-area Google Business Profile

1. Claim an existing profile or create one profile for the business. Use **Masum Reza** if that is the name customers know from your business materials. Select the closest available category for the main service you provide and list the actual secondary services in the services editor. [Business Profile guidelines](https://support.google.com/business/answer/3038177)
2. Set the profile up as a service-area business for doorstep work. Provide any address required through Google's private verification process and turn off public display of the address if you travel to customers and do not receive them there. Enter Chanchal and any specific nearby service areas you actually visit. Check additional localities before adding them to the profile or website. [Set service areas](https://support.google.com/business/answer/9157481) · [Manage address visibility](https://support.google.com/business/answer/2853879)
3. Add the website, the existing business phone **+91 98001 41571**, accurate contact hours where applicable, and a description of the services. Complete the verification steps Google offers. Keep contact and coverage details consistent between the profile and website. [Edit your Business Profile](https://support.google.com/business/answer/3039617) · [Verify your business](https://support.google.com/business/answer/7107242)

## Monitor search and inquiries

- Check Search Console's **Performance** report for clicks, impressions, and queries. Compare equivalent periods and look for searches around development and technical support in Chanchal and Malda. Review **Page indexing** and **Sitemaps** for access, canonical, or discovery issues after each release. [Search performance report](https://support.google.com/webmasters/answer/7576553)
- Review mobile **Core Web Vitals** for LCP, INP, and CLS when field data is available. Use PageSpeed Insights for a lab check after deployment and after significant changes to the hero, fonts, imagery, or scripts. [Core Web Vitals report](https://support.google.com/webmasters/answer/9205520) · [PageSpeed Insights](https://pagespeed.web.dev/)
- Review Business Profile performance and record actual inquiries by service and locality. Update the website and profile when visit coverage changes. [Business Profile performance](https://support.google.com/business/answer/9918094)

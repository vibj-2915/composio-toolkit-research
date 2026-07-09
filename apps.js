// Composio take-home — 100-app research dataset
// verified: true  = live web-search + docs cross-check performed by the research agent in this pass
// verified: false = desk research from training knowledge, NOT independently re-checked this pass (flagged honestly)
// selfServe: "self-serve" | "gated" | "partial"  (partial = free signup but key features/limits need sales or admin approval)
// mcp: "official" | "community" | "none"

const APPS = [

// ---------------- 1. CRM & SALES ----------------
{id:1,cat:"CRM & Sales",name:"Salesforce",oneLiner:"Enterprise CRM and platform-as-a-service",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free Developer Edition org + Connected App in minutes",
 api:"Broad REST + SOAP + Bulk + GraphQL (Salesforce Graph)",mcp:"official",mcpNote:"Salesforce MCP server (Agentforce/Data Cloud)",
 verdict:"ready",blocker:"—",evidence:"https://developer.salesforce.com/docs/apis",verified:false},

{id:2,cat:"CRM & Sales",name:"HubSpot",oneLiner:"CRM, marketing & sales hub",
 auth:"OAuth2 + Private App tokens",selfServe:"self-serve",selfServeNote:"Free CRM tier, private app token in dashboard",
 api:"Broad REST (CRM, Marketing, CMS)",mcp:"official",mcpNote:"HubSpot MCP server (beta)",
 verdict:"ready",blocker:"—",evidence:"https://developers.hubspot.com/docs/api/overview",verified:false},

{id:3,cat:"CRM & Sales",name:"Pipedrive",oneLiner:"Sales pipeline CRM",
 auth:"OAuth2 + API token",selfServe:"self-serve",selfServeNote:"14-day trial, API token on any plan",
 api:"Broad REST",mcp:"community",mcpNote:"Several community MCP wrappers",
 verdict:"ready",blocker:"—",evidence:"https://developers.pipedrive.com/docs/api/v1",verified:false},

{id:4,cat:"CRM & Sales",name:"Attio",oneLiner:"Modern, flexible workspace CRM",
 auth:"API key + OAuth2 (for apps)",selfServe:"self-serve",selfServeNote:"Free plan, API key from workspace settings",
 api:"Broad REST",mcp:"official",mcpNote:"Attio ships an official MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developers.attio.com/",verified:false},

{id:5,cat:"CRM & Sales",name:"Twenty",oneLiner:"Open-source CRM (Airtable-like UX)",
 auth:"API key",selfServe:"self-serve",selfServeNote:"Fully open-source, self-host or free cloud tier",
 api:"REST + GraphQL, broad for an OSS project",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://twenty.com/developers",verified:false},

{id:6,cat:"CRM & Sales",name:"Podio",oneLiner:"Citrix-owned flexible work/CRM database",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free client ID/secret via Podio API console",
 api:"Medium REST, mature but sparsely maintained",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Docs and platform show low ongoing investment; expect stale endpoints",
 evidence:"https://developers.podio.com/",verified:false},

{id:7,cat:"CRM & Sales",name:"Zoho CRM",oneLiner:"CRM within the Zoho suite",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free Zoho account + self-client for OAuth",
 api:"Broad REST",mcp:"community",mcpNote:"Zoho has published MCP servers for parts of the suite",
 verdict:"ready",blocker:"—",evidence:"https://www.zoho.com/crm/developer/docs/api/v7/",verified:false},

{id:8,cat:"CRM & Sales",name:"Close",oneLiner:"Inside-sales-focused CRM",
 auth:"API key + OAuth2",selfServe:"self-serve",selfServeNote:"Trial account, API key in settings",
 api:"Broad REST",mcp:"official",mcpNote:"Close has an official MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developer.close.com/",verified:false},

{id:9,cat:"CRM & Sales",name:"Copper",oneLiner:"Google-Workspace-native CRM",
 auth:"API key",selfServe:"partial",selfServeNote:"Needs a paid Copper subscription; key from settings once subscribed",
 api:"Medium REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"No free tier — paid plan required before any API key exists",
 evidence:"https://developer.copper.com/",verified:false},

{id:10,cat:"CRM & Sales",name:"DealCloud",oneLiner:"CRM/deal management for PE & M&A advisory",
 auth:"OAuth2 (client-credentials, bearer token)",selfServe:"gated",selfServeNote:"API access must be enabled per user by a site Admin/CSM; requires an existing paid DealCloud site",
 api:"Broad REST, Swagger per-site, MCP server in client preview since July 2026",mcp:"community",mcpNote:"Vendor-announced MCP server, client preview (not GA)",
 verdict:"partial",blocker:"No public self-serve signup — you must already be a paying customer, and an org admin must flip on API access per user",
 evidence:"https://api.docs.dealcloud.com/docs/apikeys",verified:true},

// ---------------- 2. SUPPORT & HELPDESK ----------------
{id:11,cat:"Support & Helpdesk",name:"Zendesk",oneLiner:"Customer service / ticketing platform",
 auth:"OAuth2 + API token",selfServe:"self-serve",selfServeNote:"Free trial, API token in admin center",
 api:"Broad REST",mcp:"official",mcpNote:"Zendesk MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developer.zendesk.com/api-reference/",verified:false},

{id:12,cat:"Support & Helpdesk",name:"Intercom",oneLiner:"Customer messaging & support platform",
 auth:"OAuth2 + Access token",selfServe:"self-serve",selfServeNote:"Free dev workspace, access token instantly",
 api:"Broad REST",mcp:"official",mcpNote:"Intercom MCP server (Fin/agent tooling)",
 verdict:"ready",blocker:"—",evidence:"https://developers.intercom.com/",verified:false},

{id:13,cat:"Support & Helpdesk",name:"Freshdesk",oneLiner:"Helpdesk/ticketing (Freshworks)",
 auth:"API key",selfServe:"self-serve",selfServeNote:"21-day free trial, key from profile settings",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://developers.freshdesk.com/api/",verified:false},

{id:14,cat:"Support & Helpdesk",name:"Front",oneLiner:"Shared inbox / customer comms",
 auth:"OAuth2 + API token",selfServe:"self-serve",selfServeNote:"Trial account, token via developer settings",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://dev.frontapp.com/",verified:false},

{id:15,cat:"Support & Helpdesk",name:"Pylon",oneLiner:"B2B customer support/ops platform (Slack/Teams/Discord-native)",
 auth:"Bearer API token",selfServe:"self-serve",selfServeNote:"Only Admin users can create the token, but no sales gate — any workspace admin can self-serve",
 api:"Broad REST (issues, accounts, contacts, KB, tasks) — full OpenAPI spec published",mcp:"official",mcpNote:"'Pylon MCP' listed directly in their docs nav",
 verdict:"ready",blocker:"—",evidence:"https://docs.usepylon.com/pylon-docs/developer/api/authentication",verified:true},

{id:16,cat:"Support & Helpdesk",name:"LiveAgent",oneLiner:"Multichannel helpdesk",
 auth:"API key",selfServe:"self-serve",selfServeNote:"Free trial, key from account settings",
 api:"Medium REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://www.liveagent.com/api/",verified:false},

{id:17,cat:"Support & Helpdesk",name:"Plain",oneLiner:"B2B support tool built API-first",
 auth:"API key + GraphQL",selfServe:"self-serve",selfServeNote:"Free tier, key generated instantly",
 api:"Broad GraphQL (API-first by design)",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://www.plain.com/docs/api-reference/graphql-api",verified:false},

{id:18,cat:"Support & Helpdesk",name:"Help Scout",oneLiner:"Email-based helpdesk for small teams",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free trial, app credentials from developer settings",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://developer.helpscout.com/",verified:false},

{id:19,cat:"Support & Helpdesk",name:"Gorgias",oneLiner:"Ecommerce-focused helpdesk (Shopify-native)",
 auth:"OAuth2 + Basic (API key)",selfServe:"self-serve",selfServeNote:"Free trial, basic auth key available immediately",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://developers.gorgias.com/",verified:false},

{id:20,cat:"Support & Helpdesk",name:"Gladly",oneLiner:"Customer-centric (not ticket-centric) support platform",
 auth:"OAuth2 / API key",selfServe:"gated",selfServeNote:"Enterprise sales-led product; no public self-serve trial or sandbox",
 api:"REST, docs largely behind a customer login",mcp:"none",mcpNote:"—",
 verdict:"blocked",blocker:"Contact-sales gate — no way to get credentials without becoming a paying customer",
 evidence:"https://developer.gladly.com/",verified:false},

// ---------------- 3. COMMUNICATIONS & MESSAGING ----------------
{id:21,cat:"Comms & Messaging",name:"Slack",oneLiner:"Team chat platform",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free workspace, create an app at api.slack.com instantly",
 api:"Very broad REST + Events API + Socket Mode",mcp:"official",mcpNote:"Slack MCP server",
 verdict:"ready",blocker:"—",evidence:"https://api.slack.com/",verified:false},

{id:22,cat:"Comms & Messaging",name:"Twilio",oneLiner:"Programmable SMS/voice/video",
 auth:"API key/secret + Basic (Account SID/Auth token)",selfServe:"self-serve",selfServeNote:"Free trial account with credits",
 api:"Very broad REST",mcp:"official",mcpNote:"Twilio Alpha MCP server",
 verdict:"ready",blocker:"—",evidence:"https://www.twilio.com/docs/usage/api",verified:false},

{id:23,cat:"Comms & Messaging",name:"Zoho Cliq",oneLiner:"Team chat (Zoho suite)",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free Zoho account + self-client",
 api:"Medium REST + bots/webhooks",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://www.zoho.com/cliq/help/platform/api-collection.html",verified:false},

{id:24,cat:"Comms & Messaging",name:"Lark (Larksuite)",oneLiner:"All-in-one collaboration suite (ByteDance)",
 auth:"OAuth2 + tenant access token",selfServe:"self-serve",selfServeNote:"Free developer account at open.larksuite.com",
 api:"Broad REST across messaging, docs, calendar",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://open.larksuite.com/document",verified:false},

{id:25,cat:"Comms & Messaging",name:"Pumble",oneLiner:"Slack-alternative team chat",
 auth:"API key",selfServe:"partial",selfServeNote:"Free plan exists, but public API is limited/newer and thinly documented",
 api:"Narrow REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"API surface is small — mostly webhooks/basic messaging, not a full toolkit yet",
 evidence:"https://pumble.com/help/integrations-and-api/api/",verified:false},

{id:26,cat:"Comms & Messaging",name:"Discord",oneLiner:"Community chat/voice platform",
 auth:"OAuth2 + Bot token",selfServe:"self-serve",selfServeNote:"Free developer portal, bot token instantly",
 api:"Very broad REST + Gateway (websocket)",mcp:"community",mcpNote:"Multiple community MCP servers",
 verdict:"ready",blocker:"—",evidence:"https://discord.com/developers/docs/intro",verified:false},

{id:27,cat:"Comms & Messaging",name:"Telegram",oneLiner:"Messaging app with a first-class Bot API",
 auth:"Bot token (via BotFather) / MTProto for full client API",selfServe:"self-serve",selfServeNote:"Bot token free & instant via @BotFather",
 api:"Broad Bot API; full client API (MTProto) is heavier but still self-serve with api_id/api_hash",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://core.telegram.org/bots/api",verified:false},

{id:28,cat:"Comms & Messaging",name:"WhatsApp Business",oneLiner:"Meta's business messaging API",
 auth:"OAuth2 + Meta App review for production",selfServe:"partial",selfServeNote:"Sandbox/test number is self-serve; production sending requires Meta Business verification & template approval",
 api:"Broad REST (Cloud API)",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Business verification + message-template approval gate before real sending",
 evidence:"https://developers.facebook.com/docs/whatsapp",verified:false},

{id:29,cat:"Comms & Messaging",name:"Aircall",oneLiner:"Cloud call-center/phone system",
 auth:"OAuth2 + Basic (API id/token)",selfServe:"partial",selfServeNote:"Requires an Aircall paid subscription to get API credentials",
 api:"Medium-broad REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"No free dev tier — needs a live paid account",
 evidence:"https://developer.aircall.io/",verified:false},

{id:30,cat:"Comms & Messaging",name:"Vonage",oneLiner:"Communications APIs (SMS/voice/video)",
 auth:"API key/secret + JWT (for Voice)",selfServe:"self-serve",selfServeNote:"Free trial account with credit",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://developer.vonage.com/",verified:false},

// ---------------- 4. MARKETING, ADS, EMAIL & SOCIAL ----------------
{id:31,cat:"Marketing/Ads/Social",name:"Google Ads",oneLiner:"Search/display advertising platform",
 auth:"OAuth2 + Developer token",selfServe:"partial",selfServeNote:"OAuth is self-serve, but a Developer Token requires Google approval (Basic/Standard access review)",
 api:"Broad gRPC/REST (Google Ads API)",mcp:"community",mcpNote:"—",
 verdict:"partial",blocker:"Developer token approval step (can take days) before real traffic",
 evidence:"https://developers.google.com/google-ads/api/docs/start",verified:false},

{id:32,cat:"Marketing/Ads/Social",name:"Meta Ads",oneLiner:"Facebook/Instagram advertising platform",
 auth:"OAuth2 + Meta App review",selfServe:"partial",selfServeNote:"Dev/test mode self-serve; standard access to ad-account-level data needs App Review",
 api:"Broad REST (Marketing API)",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"App Review gate for most permissions beyond your own test ad account",
 evidence:"https://developers.facebook.com/docs/marketing-apis",verified:false},

{id:33,cat:"Marketing/Ads/Social",name:"LinkedIn Ads",oneLiner:"LinkedIn advertising platform",
 auth:"OAuth2",selfServe:"gated",selfServeNote:"Marketing API access requires LinkedIn Partner Program approval — no open self-serve tier",
 api:"REST, but access itself is the gate",mcp:"none",mcpNote:"—",
 verdict:"blocked",blocker:"Partner-program application & approval required just to get API access",
 evidence:"https://learn.microsoft.com/linkedin/marketing/",verified:false},

{id:34,cat:"Marketing/Ads/Social",name:"GoHighLevel",oneLiner:"All-in-one sales/marketing platform for agencies",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free 14-day trial + Developer portal — Marketplace app OAuth self-serve",
 api:"Broad REST (v2 API)",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://highlevel.stoplight.io/",verified:false},

{id:35,cat:"Marketing/Ads/Social",name:"Mailchimp",oneLiner:"Email marketing platform",
 auth:"OAuth2 + API key",selfServe:"self-serve",selfServeNote:"Free plan, API key from account settings",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://mailchimp.com/developer/",verified:false},

{id:36,cat:"Marketing/Ads/Social",name:"Klaviyo",oneLiner:"Email/SMS marketing for ecommerce",
 auth:"API key (private) + OAuth2 (public apps)",selfServe:"self-serve",selfServeNote:"Free tier, private key instantly",
 api:"Broad REST",mcp:"official",mcpNote:"Klaviyo MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developers.klaviyo.com/",verified:false},

{id:37,cat:"Marketing/Ads/Social",name:"systeme.io",oneLiner:"Funnel builder / all-in-one marketing suite",
 auth:"API key",selfServe:"self-serve",selfServeNote:"Free plan, key from settings",
 api:"Narrow-medium REST (contacts, funnels, courses)",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"Surface is thin outside contacts/funnels",evidence:"https://systeme.io/api-documentation",verified:false},

{id:38,cat:"Marketing/Ads/Social",name:"Pinterest",oneLiner:"Visual discovery / ads platform",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free developer account, standard access self-serve; higher tiers need review",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"Advanced ad-account scopes need app review",evidence:"https://developers.pinterest.com/",verified:false},

{id:39,cat:"Marketing/Ads/Social",name:"Threads (Meta)",oneLiner:"Meta's text-based social app",
 auth:"OAuth2 + Meta App review",selfServe:"partial",selfServeNote:"Self-serve for your own account; broader posting/publishing scopes need review",
 api:"Narrow-medium REST (Threads API is young)",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"API surface still limited vs. other Meta products",evidence:"https://developers.facebook.com/docs/threads",verified:false},

{id:40,cat:"Marketing/Ads/Social",name:"SendGrid",oneLiner:"Transactional/marketing email API (Twilio)",
 auth:"API key",selfServe:"self-serve",selfServeNote:"Free tier, key instantly",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://www.twilio.com/docs/sendgrid/api-reference",verified:false},

// ---------------- 5. ECOMMERCE ----------------
{id:41,cat:"Ecommerce",name:"Shopify",oneLiner:"Ecommerce storefront platform",
 auth:"OAuth2 + Admin API access tokens",selfServe:"self-serve",selfServeNote:"Free dev store + Partner account",
 api:"Very broad REST + GraphQL Admin API",mcp:"official",mcpNote:"Shopify Dev MCP server",
 verdict:"ready",blocker:"—",evidence:"https://shopify.dev/",verified:false},

{id:42,cat:"Ecommerce",name:"WooCommerce",oneLiner:"WordPress ecommerce plugin",
 auth:"API key/secret (Basic-style consumer key/secret)",selfServe:"self-serve",selfServeNote:"Self-hosted, generate keys directly in wp-admin — no gatekeeper",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"Requires the merchant's own WP install (no shared sandbox)",
 evidence:"https://woocommerce.com/document/woocommerce-rest-api/",verified:false},

{id:43,cat:"Ecommerce",name:"BigCommerce",oneLiner:"Ecommerce SaaS platform",
 auth:"OAuth2 + API account tokens",selfServe:"self-serve",selfServeNote:"Free trial store, API token from control panel",
 api:"Broad REST + GraphQL (storefront)",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://developer.bigcommerce.com/",verified:false},

{id:44,cat:"Ecommerce",name:"Salesforce Commerce Cloud",oneLiner:"Enterprise ecommerce platform",
 auth:"OAuth2 (Account Manager)",selfServe:"gated",selfServeNote:"Requires an existing licensed SFCC instance/sandbox — not publicly self-serve",
 api:"Broad REST (Open Commerce API / SCAPI)",mcp:"none",mcpNote:"—",
 verdict:"blocked",blocker:"No public trial; sandbox provisioning is customer/partner-gated",
 evidence:"https://developer.salesforce.com/docs/commerce",verified:false},

{id:45,cat:"Ecommerce",name:"Magento (Adobe Commerce)",oneLiner:"Enterprise ecommerce platform (Adobe)",
 auth:"OAuth1/OAuth2 + token (integration tokens)",selfServe:"partial",selfServeNote:"Open-source Magento Community edition is self-hostable/free; Adobe Commerce (enterprise) is sales-gated",
 api:"Broad REST + GraphQL",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Enterprise tier gated; OSS tier requires self-hosting",
 evidence:"https://developer.adobe.com/commerce/",verified:false},

{id:46,cat:"Ecommerce",name:"Squarespace",oneLiner:"Website/ecommerce builder",
 auth:"OAuth2 + API key (Commerce APIs)",selfServe:"partial",selfServeNote:"Commerce API keys only issued on paid Commerce plans",
 api:"Narrow-medium REST (Commerce + Scheduling only, not full site)",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Requires a paid Commerce plan; API surface covers commerce/scheduling only",
 evidence:"https://developers.squarespace.com/",verified:false},

{id:47,cat:"Ecommerce",name:"Ecwid",oneLiner:"Embeddable ecommerce widget/platform (Lightspeed)",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free plan, app credentials from Ecwid developer console",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://api-docs.ecwid.com/",verified:false},

{id:48,cat:"Ecommerce",name:"Gumroad",oneLiner:"Creator storefront for digital products",
 auth:"OAuth2 + access token",selfServe:"self-serve",selfServeNote:"Free account, token generated in settings",
 api:"Medium REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://gumroad.com/api",verified:false},

{id:49,cat:"Ecommerce",name:"Amazon Selling Partner API",oneLiner:"API for Amazon marketplace sellers",
 auth:"OAuth2 (LWA) + AWS SigV4 signing",selfServe:"partial",selfServeNote:"Requires an existing Amazon Seller/Vendor account and app registration/approval per role",
 api:"Very broad REST, but role-based access approval needed per API section",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Must be a registered seller and get approved per data-access role — meaningful onboarding friction",
 evidence:"https://developer-docs.amazon.com/sp-api/",verified:false},

{id:50,cat:"Ecommerce",name:"fanbasis",oneLiner:"Creator/digital-product payments & fulfillment platform",
 auth:"API key (x-api-key header, no OAuth)",selfServe:"partial",selfServeNote:"Dashboard signup is self-serve and API key is issued immediately with a sandbox, but FanBasis is Merchant-of-Record — real payouts need underwriting/approval",
 api:"Medium REST (checkout sessions, subscriptions, refunds, webhooks) + hosted-checkout SDK",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Sandbox is open, but live money movement requires MoR underwriting approval",
 evidence:"https://apidocs.fan/",verified:true},

// ---------------- 6. DATA, SEO & SCRAPING ----------------
{id:51,cat:"Data/SEO/Scraping",name:"DataForSEO",oneLiner:"SEO/SERP data APIs",
 auth:"Basic auth (login/password)",selfServe:"self-serve",selfServeNote:"Pay-as-you-go signup, credentials immediately",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://docs.dataforseo.com/v3/",verified:false},

{id:52,cat:"Data/SEO/Scraping",name:"SE Ranking",oneLiner:"SEO/rank-tracking platform",
 auth:"API key",selfServe:"partial",selfServeNote:"Key only unlocked on paid plans (no free API tier)",
 api:"Medium REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"No free/trial API access",evidence:"https://seranking.com/api.html",verified:false},

{id:53,cat:"Data/SEO/Scraping",name:"Ahrefs",oneLiner:"SEO backlink/keyword data",
 auth:"API key (token)",selfServe:"partial",selfServeNote:"API only ships with certain paid subscription tiers, sold separately as API units",
 api:"Medium REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"No free tier — API access itself is a paid add-on",
 evidence:"https://ahrefs.com/api",verified:false},

{id:54,cat:"Data/SEO/Scraping",name:"MrScraper",oneLiner:"No-code web scraping platform",
 auth:"API key",selfServe:"self-serve",selfServeNote:"Free tier with credits, key from dashboard",
 api:"Narrow-medium REST (scraper jobs/results)",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"Small vendor — narrower surface & thinner docs than Apify/Firecrawl/Bright Data",
 evidence:"https://docs.mrscraper.com/",verified:false},

{id:55,cat:"Data/SEO/Scraping",name:"Apify",oneLiner:"Web scraping / automation actor platform",
 auth:"API token",selfServe:"self-serve",selfServeNote:"Free tier with monthly credits, token instantly",
 api:"Very broad REST (platform + thousands of community actors)",mcp:"official",mcpNote:"Apify MCP server",
 verdict:"ready",blocker:"—",evidence:"https://docs.apify.com/api/v2",verified:false},

{id:56,cat:"Data/SEO/Scraping",name:"Firecrawl",oneLiner:"LLM-ready web scraping/crawling API",
 auth:"API key",selfServe:"self-serve",selfServeNote:"Free tier, key instantly",
 api:"Broad REST, built for agent use-cases",mcp:"official",mcpNote:"Firecrawl MCP server (first-party)",
 verdict:"ready",blocker:"—",evidence:"https://docs.firecrawl.dev/",verified:false},

{id:57,cat:"Data/SEO/Scraping",name:"Bright Data",oneLiner:"Proxy network + scraping infrastructure",
 auth:"API token",selfServe:"self-serve",selfServeNote:"Free trial credits, token instantly",
 api:"Broad REST",mcp:"official",mcpNote:"Bright Data MCP server",
 verdict:"ready",blocker:"—",evidence:"https://docs.brightdata.com/",verified:false},

{id:58,cat:"Data/SEO/Scraping",name:"Sherlock",oneLiner:"OSINT username-enumeration CLI tool",
 auth:"none (local tool, not a hosted API)",selfServe:"self-serve",selfServeNote:"Open-source Python CLI — no account/key at all",
 api:"No API — command-line tool only",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Not a hosted API; an agent toolkit would have to shell out to the CLI or wrap it in a custom service",
 evidence:"https://github.com/sherlock-project/sherlock",verified:false},

{id:59,cat:"Data/SEO/Scraping",name:"Waterfall.io",oneLiner:"B2B contact/company data enrichment (waterfalls 30+ vendors)",
 auth:"API key (x-api-key / x-waterfall-api-key header)",selfServe:"self-serve",selfServeNote:"Usage-based pricing, no monthly commitment — sign up, get key",
 api:"Medium-broad REST: Prospector, Contact/Phone/Company Enrichment, Email Verification",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://www.waterfall.io/",verified:true},

{id:60,cat:"Data/SEO/Scraping",name:"Clay",oneLiner:"GTM data-enrichment orchestration workspace",
 auth:"API key (for Clay's own webhook/API endpoints); underlying providers via their own keys",selfServe:"self-serve",selfServeNote:"Free trial, but Clay is fundamentally a UI-driven table tool, not an API-first product",
 api:"Narrow — table/webhook-triggered rather than a general-purpose REST surface",mcp:"community",mcpNote:"—",
 verdict:"partial",blocker:"Product is UI-first (spreadsheet-style workflows); the public API is thin relative to what the UI can do",
 evidence:"https://www.clay.com/",verified:false},

// ---------------- 7. DEVELOPER, INFRA & DATA PLATFORMS ----------------
{id:61,cat:"Dev/Infra/Data",name:"GitHub",oneLiner:"Code hosting & collaboration",
 auth:"OAuth2 + PAT (fine-grained tokens) + GitHub Apps",selfServe:"self-serve",selfServeNote:"Free account, PAT instantly",
 api:"Very broad REST + GraphQL",mcp:"official",mcpNote:"GitHub's official MCP server",
 verdict:"ready",blocker:"—",evidence:"https://docs.github.com/rest",verified:false},

{id:62,cat:"Dev/Infra/Data",name:"Vercel",oneLiner:"Frontend deployment platform",
 auth:"OAuth2 + access token",selfServe:"self-serve",selfServeNote:"Free hobby tier, token from account settings",
 api:"Broad REST",mcp:"official",mcpNote:"Vercel MCP server",
 verdict:"ready",blocker:"—",evidence:"https://vercel.com/docs/rest-api",verified:false},

{id:63,cat:"Dev/Infra/Data",name:"Netlify",oneLiner:"Frontend deployment/hosting platform",
 auth:"OAuth2 + Personal access token",selfServe:"self-serve",selfServeNote:"Free tier, token instantly",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://docs.netlify.com/api/get-started/",verified:false},

{id:64,cat:"Dev/Infra/Data",name:"Cloudflare",oneLiner:"CDN/edge/security platform",
 auth:"API token (scoped) + Global API key (legacy)",selfServe:"self-serve",selfServeNote:"Free tier, scoped token instantly",
 api:"Very broad REST",mcp:"official",mcpNote:"Multiple official Cloudflare MCP servers (Workers, docs, etc.)",
 verdict:"ready",blocker:"—",evidence:"https://developers.cloudflare.com/api/",verified:false},

{id:65,cat:"Dev/Infra/Data",name:"Supabase",oneLiner:"Postgres-based backend-as-a-service",
 auth:"API key (anon/service role) + Personal access token for Management API",selfServe:"self-serve",selfServeNote:"Free tier, keys instantly",
 api:"Broad REST + GraphQL (via PostgREST) + Management API",mcp:"official",mcpNote:"Supabase MCP server",
 verdict:"ready",blocker:"—",evidence:"https://supabase.com/docs/reference/api",verified:false},

{id:66,cat:"Dev/Infra/Data",name:"Neo4j",oneLiner:"Graph database",
 auth:"Basic auth / Bearer (Aura API uses OAuth2 client-credentials)",selfServe:"self-serve",selfServeNote:"Free AuraDB tier, credentials instantly",
 api:"Broad — Bolt protocol/driver-based + Aura REST management API",mcp:"official",mcpNote:"Neo4j MCP server (Cypher/graph tools)",
 verdict:"ready",blocker:"—",evidence:"https://neo4j.com/docs/",verified:false},

{id:67,cat:"Dev/Infra/Data",name:"Snowflake",oneLiner:"Cloud data warehouse",
 auth:"OAuth2 / key-pair auth / Basic",selfServe:"self-serve",selfServeNote:"30-day free trial with credits",
 api:"Broad REST (SQL API) + Snowpark",mcp:"official",mcpNote:"Snowflake Cortex MCP server",
 verdict:"ready",blocker:"—",evidence:"https://docs.snowflake.com/en/developer-guide/sql-api/",verified:false},

{id:68,cat:"Dev/Infra/Data",name:"MongoDB Atlas",oneLiner:"Managed MongoDB cloud database",
 auth:"API key (digest auth) for Admin API; connection-string auth for data",selfServe:"self-serve",selfServeNote:"Free M0 cluster, key instantly",
 api:"Broad REST (Atlas Admin API) + Data API",mcp:"official",mcpNote:"MongoDB MCP server",
 verdict:"ready",blocker:"—",evidence:"https://www.mongodb.com/docs/atlas/api/",verified:false},

{id:69,cat:"Dev/Infra/Data",name:"Datadog",oneLiner:"Observability/monitoring platform",
 auth:"API key + Application key",selfServe:"self-serve",selfServeNote:"Free 14-day trial, keys instantly",
 api:"Very broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://docs.datadoghq.com/api/latest/",verified:false},

{id:70,cat:"Dev/Infra/Data",name:"Sentry",oneLiner:"Error tracking/observability",
 auth:"OAuth2 + Auth token",selfServe:"self-serve",selfServeNote:"Free developer tier, token instantly",
 api:"Broad REST",mcp:"official",mcpNote:"Sentry MCP server",
 verdict:"ready",blocker:"—",evidence:"https://docs.sentry.io/api/",verified:false},

// ---------------- 8. PRODUCTIVITY & PROJECT MANAGEMENT ----------------
{id:71,cat:"Productivity/PM",name:"Notion",oneLiner:"Docs/wiki/database workspace",
 auth:"OAuth2 + Internal integration token",selfServe:"self-serve",selfServeNote:"Free tier, internal integration token instantly",
 api:"Broad REST",mcp:"official",mcpNote:"Notion MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developers.notion.com/",verified:false},

{id:72,cat:"Productivity/PM",name:"Airtable",oneLiner:"Spreadsheet-database hybrid",
 auth:"OAuth2 + Personal access token",selfServe:"self-serve",selfServeNote:"Free tier, PAT instantly",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://airtable.com/developers/web/api/introduction",verified:false},

{id:73,cat:"Productivity/PM",name:"Linear",oneLiner:"Issue tracking for software teams",
 auth:"OAuth2 + API key",selfServe:"self-serve",selfServeNote:"Free tier, key instantly",
 api:"Broad GraphQL",mcp:"official",mcpNote:"Linear MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developers.linear.app/",verified:false},

{id:74,cat:"Productivity/PM",name:"Jira",oneLiner:"Issue tracking/agile PM (Atlassian)",
 auth:"OAuth2 + API token (Basic)",selfServe:"self-serve",selfServeNote:"Free tier, API token instantly",
 api:"Very broad REST",mcp:"official",mcpNote:"Atlassian's Rovo/remote MCP server covers Jira",
 verdict:"ready",blocker:"—",evidence:"https://developer.atlassian.com/cloud/jira/platform/rest/v3/",verified:false},

{id:75,cat:"Productivity/PM",name:"Asana",oneLiner:"Work/task management",
 auth:"OAuth2 + Personal access token",selfServe:"self-serve",selfServeNote:"Free tier, PAT instantly",
 api:"Broad REST",mcp:"official",mcpNote:"Asana MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developers.asana.com/",verified:false},

{id:76,cat:"Productivity/PM",name:"Monday.com",oneLiner:"Work OS / project management",
 auth:"OAuth2 + API token",selfServe:"self-serve",selfServeNote:"Free tier, token instantly",
 api:"Broad GraphQL",mcp:"official",mcpNote:"monday.com MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developer.monday.com/api-reference/",verified:false},

{id:77,cat:"Productivity/PM",name:"ClickUp",oneLiner:"All-in-one productivity/PM platform",
 auth:"OAuth2 + Personal API token",selfServe:"self-serve",selfServeNote:"Free tier, token instantly",
 api:"Broad REST",mcp:"official",mcpNote:"ClickUp MCP server",
 verdict:"ready",blocker:"—",evidence:"https://developer.clickup.com/",verified:false},

{id:78,cat:"Productivity/PM",name:"Coda",oneLiner:"Docs + apps hybrid workspace",
 auth:"API token",selfServe:"self-serve",selfServeNote:"Free tier, token instantly",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://coda.io/developers/apis/v1",verified:false},

{id:79,cat:"Productivity/PM",name:"Smartsheet",oneLiner:"Spreadsheet-based work management",
 auth:"OAuth2 + API access token",selfServe:"self-serve",selfServeNote:"Free trial, token instantly",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://smartsheet.redoc.ly/",verified:false},

{id:80,cat:"Productivity/PM",name:"Harvest",oneLiner:"Time tracking & invoicing",
 auth:"OAuth2 + Personal access token",selfServe:"self-serve",selfServeNote:"Free trial, PAT instantly",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://help.getharvest.com/api-v2/",verified:false},

// ---------------- 9. FINANCE & FINTECH ----------------
{id:81,cat:"Finance/Fintech",name:"Stripe",oneLiner:"Payments processing platform",
 auth:"API key (secret/publishable) + OAuth2 (Connect)",selfServe:"self-serve",selfServeNote:"Free account, test-mode keys instantly",
 api:"Very broad REST",mcp:"official",mcpNote:"Stripe's official MCP server",
 verdict:"ready",blocker:"—",evidence:"https://stripe.com/docs/api",verified:false},

{id:82,cat:"Finance/Fintech",name:"Plaid",oneLiner:"Bank account connectivity API",
 auth:"API key/secret",selfServe:"self-serve",selfServeNote:"Free Sandbox environment; production access needs an app review before go-live",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Sandbox is fully self-serve, but production access requires Plaid's app-review process",
 evidence:"https://plaid.com/docs/",verified:false},

{id:83,cat:"Finance/Fintech",name:"Binance",oneLiner:"Crypto exchange",
 auth:"API key/secret (HMAC signing)",selfServe:"self-serve",selfServeNote:"Free account, key instantly (KYC needed for trading, not for market data)",
 api:"Very broad REST + WebSocket",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"KYC required for account-level (trading) endpoints; market-data endpoints are open",
 evidence:"https://binance-docs.github.io/apidocs/",verified:false},

{id:84,cat:"Finance/Fintech",name:"Paygent Connect",oneLiner:"Payment orchestration layer (NMI-powered)",
 auth:"API key / merchant credentials (NMI-style)",selfServe:"gated",selfServeNote:"No public developer signup found; appears to be provisioned per-merchant through a reseller/partner relationship",
 api:"Unclear — no independently discoverable public API reference",mcp:"none",mcpNote:"—",
 verdict:"blocked",blocker:"Could not locate public developer docs or a self-serve signup path — this one defeated the agent; flagging as needs-outreach",
 evidence:"— (no public docs found; would need direct vendor contact)",verified:true},

{id:85,cat:"Finance/Fintech",name:"iPayX",oneLiner:"FX-forensic-audit layer that detects hidden markup in cross-border payments",
 auth:"None needed for mid-market rates; free API key for live provider-quote comparisons",selfServe:"self-serve",selfServeNote:"Free key at ipayx.ai; core function even works keyless",
 api:"Narrow, purpose-built REST + an already-published open-source MCP server",mcp:"official",mcpNote:"github.com/Ipayx-stellar/mcp-fx-audit — genuinely agent-native, ships as an npx-installable MCP server today",
 verdict:"ready",blocker:"Narrow single-purpose surface (FX auditing only), not a general toolkit",
 evidence:"https://github.com/Ipayx-stellar/mcp-fx-audit",verified:true},

{id:86,cat:"Finance/Fintech",name:"QuickBooks",oneLiner:"Small-business accounting software (Intuit)",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free Intuit developer sandbox company",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://developer.intuit.com/",verified:false},

{id:87,cat:"Finance/Fintech",name:"Xero",oneLiner:"Small-business accounting software",
 auth:"OAuth2",selfServe:"self-serve",selfServeNote:"Free developer account + demo company",
 api:"Broad REST",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://developer.xero.com/",verified:false},

{id:88,cat:"Finance/Fintech",name:"Brex",oneLiner:"Corporate cards/spend management",
 auth:"OAuth2 + API key",selfServe:"partial",selfServeNote:"Requires an active Brex business account (approval-based onboarding) before API access",
 api:"Medium-broad REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Underlying Brex account requires business underwriting",
 evidence:"https://developer.brex.com/",verified:false},

{id:89,cat:"Finance/Fintech",name:"Ramp",oneLiner:"Corporate cards/spend management",
 auth:"OAuth2",selfServe:"partial",selfServeNote:"Sandbox is self-serve for registered partners; production needs an active, approved Ramp account",
 api:"Broad REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Underlying Ramp account requires business approval",
 evidence:"https://docs.ramp.com/",verified:false},

{id:90,cat:"Finance/Fintech",name:"PitchBook",oneLiner:"Private-market/VC/PE research data",
 auth:"API key",selfServe:"gated",selfServeNote:"Data API is bundled into enterprise PitchBook subscriptions; contact-sales only",
 api:"REST, docs behind login",mcp:"none",mcpNote:"—",
 verdict:"blocked",blocker:"Classic contact-sales gate — expensive research subscription required just to see API docs",
 evidence:"https://pitchbook.com/",verified:false},

// ---------------- 10. AI, RESEARCH & MEDIA-NATIVE ----------------
{id:91,cat:"AI/Research/Media",name:"NotebookLM",oneLiner:"Google's AI research/notebook assistant",
 auth:"OAuth2 (Google Cloud / Gemini Enterprise)",selfServe:"gated",selfServeNote:"Consumer NotebookLM has no public API; programmatic access lives inside Gemini Enterprise API, which is a managed enterprise product",
 api:"No public consumer API — enterprise-only surface",mcp:"none",mcpNote:"—",
 verdict:"blocked",blocker:"No self-serve API for the product most people mean by 'NotebookLM'",
 evidence:"https://cloud.google.com/gemini",verified:false},

{id:92,cat:"AI/Research/Media",name:"Otter.ai",oneLiner:"AI meeting transcription/notes",
 auth:"OAuth2 / API key (business tier)",selfServe:"partial",selfServeNote:"No fully public self-serve API console; access has historically required a Business plan + developer request, though an MCP server exists",
 api:"Narrow, mostly transcript retrieval",mcp:"community",mcpNote:"Community-built Otter MCP server exists (help.otter.ai references it)",
 verdict:"partial",blocker:"API access tier/approval unclear from public docs alone",
 evidence:"https://help.otter.ai/",verified:false},

{id:93,cat:"AI/Research/Media",name:"Fathom",oneLiner:"AI meeting recorder/notetaker",
 auth:"API key (Team/Business plans)",selfServe:"partial",selfServeNote:"Fathom is free for the core product, but the API is gated to paid Team plans",
 api:"Narrow REST (meetings/recordings/summaries)",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"API is a paid-plan feature, not available on the free tier",
 evidence:"https://fathom.video/",verified:false},

{id:94,cat:"AI/Research/Media",name:"Consensus",oneLiner:"AI research-paper search engine",
 auth:"OAuth2 (requested — not yet generally available)",selfServe:"gated",selfServeNote:"Public API/OAuth access is 'request access' only, no open self-serve signup",
 api:"Unclear/limited public surface",mcp:"none",mcpNote:"—",
 verdict:"blocked",blocker:"Access-request gate; no confirmed self-serve path",
 evidence:"https://consensus.app/",verified:false},

{id:95,cat:"AI/Research/Media",name:"Reducto",oneLiner:"Document parsing/extraction API for AI pipelines",
 auth:"API key",selfServe:"self-serve",selfServeNote:"Free-credit signup, key instantly",
 api:"Broad REST, built API-first for LLM pipelines",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"—",evidence:"https://reducto.ai/",verified:false},

{id:96,cat:"AI/Research/Media",name:"Devin",oneLiner:"Autonomous AI software engineer (Cognition)",
 auth:"API key",selfServe:"partial",selfServeNote:"Devin itself is a paid product; API/MCP access ships with a Devin subscription",
 api:"Medium REST, session-oriented (spin up a Devin session, poll status)",mcp:"official",mcpNote:"Devin ships an official MCP server",
 verdict:"partial",blocker:"No free tier — must be a paying Devin customer to get API credentials",
 evidence:"https://docs.devin.ai/",verified:false},

{id:97,cat:"AI/Research/Media",name:"Higgsfield",oneLiner:"AI video/content generation suite",
 auth:"API key",selfServe:"partial",selfServeNote:"Primarily a consumer app/CLI product; API access is newer and thinner than the core creative app",
 api:"Narrow REST/CLI, generation-job based",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"Product is app-first; programmatic surface is still maturing",
 evidence:"https://higgsfield.ai/",verified:false},

{id:98,cat:"AI/Research/Media",name:"Mermaid CLI",oneLiner:"Open-source diagram-as-code renderer",
 auth:"none (local CLI, MIT-licensed OSS)",selfServe:"self-serve",selfServeNote:"npm install, no account, no key",
 api:"No hosted API — it's a local rendering tool (also runnable in a container)",mcp:"community",mcpNote:"—",
 verdict:"ready",blocker:"Not an API — toolkit would shell out to the CLI/container rather than call a REST endpoint",
 evidence:"https://github.com/mermaid-js/mermaid-cli",verified:false},

{id:99,cat:"AI/Research/Media",name:"YouTube Transcript (transcriptapi.com)",oneLiner:"Third-party API for pulling YouTube video transcripts",
 auth:"API key",selfServe:"self-serve",selfServeNote:"Free-tier signup, key instantly",
 api:"Narrow REST, single-purpose",mcp:"none",mcpNote:"—",
 verdict:"ready",blocker:"Single-endpoint utility, not a broad toolkit",evidence:"https://transcriptapi.com/",verified:false},

{id:100,cat:"AI/Research/Media",name:"Grain",oneLiner:"AI meeting recorder/highlight-clip tool",
 auth:"API key / OAuth2 (partner integrations)",selfServe:"partial",selfServeNote:"Public API access is thin/partner-oriented rather than a fully open self-serve console",
 api:"Narrow-medium REST",mcp:"none",mcpNote:"—",
 verdict:"partial",blocker:"API surface and access process not fully public",evidence:"https://grain.com/",verified:false},
];

if (typeof module !== "undefined") module.exports = APPS;

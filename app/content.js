export const siteUrl = "https://www.securefront.co.ke";

export const services = [
  {
    slug: "brand-protection",
    title: "Brand Protection Services",
    description: "Protect legitimate brands, distribution channels and consumer trust through proportionate, evidence-led assessments.",
    audience: "Brand owners, manufacturers, importers, distributors and retail businesses operating in Kenya and East Africa.",
    items: ["Anti-counterfeit risk assessments and brand protection readiness reviews", "Public-source monitoring of brand impersonation, marketplace listings and potential misuse", "Authorised distribution-channel and supplier integrity reviews", "Documentation of suspected infringement and support for client-led reporting to the appropriate authorities"],
    deliverables: ["A scoped risk and exposure assessment", "An evidence register and documented findings", "Practical recommendations to strengthen brand protection controls"],
    note: "SecureFront does not exercise statutory enforcement powers or claim to act as an authorised intellectual property agent. Any legal filings or enforcement action must be handled by the rights holder and appropriately authorised professionals or authorities.",
    interest: "Brand Protection",
  },
  {
    slug: "corporate-investigations",
    title: "Corporate Investigations",
    description: "Independent fact-finding for organisations responding to fraud, misconduct, procurement concerns and integrity risks.",
    audience: "Corporate legal, audit, compliance, security and human resources teams.",
    items: ["Review of fraud and integrity allegations", "Authorised evidence assessment and interviews", "Procurement and corporate misconduct investigations", "Findings and recommendations for proportionate remediation"],
    deliverables: ["Agreed scope and investigation plan", "Documented evidence and fact-based findings", "A report with recommendations and limitations"],
    note: "All engagements require clear legal authority, appropriate confidentiality and respect for applicable data-protection obligations.",
    interest: "Investigative services",
  },
  {
    slug: "due-diligence",
    title: "Corporate Due Diligence & Integrity",
    description: "Make more informed decisions about suppliers, commercial counterparties and business relationships using proportionate, evidence-based screening.",
    audience: "Procurement, investment, legal, risk and compliance teams.",
    items: ["Corporate registration and public-source verification", "Authorised third-party integrity assessments", "Beneficial ownership and reputational risk research", "Independent verification of relevant commercial claims and references"],
    deliverables: ["A documented verification checklist", "Sources, material findings and unresolved information gaps", "Risk-based recommendations for further verification"],
    note: "A due diligence review is not a guarantee of a counterparty's legitimacy or future performance. Scope and permitted sources are agreed with the client.",
    interest: "Investigative services",
  },
  {
    slug: "aml-cft-advisory",
    title: "Financial Crime & AML/CFT Advisory",
    description: "Strengthen financial crime risk management, fraud controls, investigative capability and institutional preparedness.",
    audience: "Financial institutions, fintechs, insurers, regulated businesses and other organisations with financial crime risk exposure.",
    items: ["Financial crime risk and fraud-control assessments", "AML/CFT framework and procedure reviews", "Financial investigation and forensic accounting support within lawful mandates", "Professional training on risk-based review and evidence quality"],
    deliverables: ["A scoped diagnostic or training-needs assessment", "Practical control and capability recommendations", "Tailored learning materials or an action plan, as agreed"],
    note: "Advisory support is not a regulatory certification or guarantee of compliance.",
    interest: "Advisory services",
  },
  {
    slug: "academy",
    title: "SecureFront Academy",
    description: "Practical professional development for investigation, financial crime, governance, security and institutional integrity teams.",
    audience: "Corporate teams, public institutions, implementing partners and specialist professionals.",
    items: ["Training-needs assessments and curriculum design", "Investigative interviewing and evidence management training", "Financial crime and anti-fraud capacity building", "Competency-based learning and mentoring frameworks"],
    deliverables: ["A tailored course or programme outline", "Practical exercises using fictional or approved training materials", "Learning objectives and assessment recommendations"],
    note: "Course arrangements, facilitators and any accreditation are confirmed for each engagement; no external accreditation is implied.",
    interest: "Training and mentoring",
  },
];

export const articles = [
  {
    slug: "trademark-recordation-kenya",
    title: "Registered your trademark? What Kenyan importers should check before their next shipment",
    category: "Brand Protection",
    description: "Understand Kenya's intellectual property recordation process and practical steps for protecting branded imports.",
    intro: "Trademark registration is an important step in protecting your brand. Businesses importing branded goods into Kenya should also understand the Anti-Counterfeit Authority’s intellectual property recordation process.",
    heading: "Before your next shipment",
    items: ["Confirm the validity and ownership of registered intellectual property rights.", "Check applicable ACA recordation and import requirements.", "Maintain current product images, packaging and authorised distributor details.", "Establish a process for documenting and reporting suspected counterfeit products."],
    closing: "The ACA announced an upgraded recordation system scheduled for November 2026. This is a good time for businesses to check their brand protection arrangements.",
    sourceLinks: [
      ["ACA recordation guidance", "https://www.aca.go.ke/recordation/faqs-intellectual-property-rights-recordation"],
      ["Official upgrade notice", "https://www.aca.go.ke/images/NOTICE_COMMENCEMENT_OF_THE_NEW_AIMS_RECORDATION_MODULE.pdf"],
      ["ACA public portal", "https://public.aims.aca.go.ke/"],
    ],
    service: "brand-protection",
    interest: "Brand Protection",
  },
  {
    slug: "supplier-due-diligence-kenya",
    title: "Five checks before engaging a new supplier in Kenya",
    category: "Corporate Due Diligence",
    description: "A practical supplier verification checklist for Kenyan businesses seeking to reduce procurement fraud and third-party risk.",
    intro: "A professional quotation, company logo and registration certificate do not necessarily establish that a supplier is credible or capable of delivering.",
    heading: "Before making a significant commercial commitment",
    items: ["Obtain an official company search.", "Verify required licences and tax-compliance documentation.", "Confirm the supplier’s operating address, management and capacity.", "Independently validate previous contracts and client references.", "Verify changed payment instructions through an established contact before transferring funds."],
    closing: "These checks should form part of a broader risk assessment, rather than serve as a guarantee of legitimacy.",
    sourceLinks: [
      ["Business Registration Service", "https://brs.go.ke/fee-schedule-companies-registry/"],
      ["KRA certificate checker", "https://ecitizen.kra.go.ke/checkers/Checkers-Certs-And-Licenses"],
    ],
    service: "due-diligence",
    interest: "Investigative services",
  },
  {
    slug: "workplace-fraud-data-protection",
    title: "Investigating workplace fraud without compromising personal data",
    category: "Corporate Investigations",
    description: "How Kenyan organisations can preserve evidence, protect personal data and conduct responsible workplace fraud investigations.",
    intro: "Internal fraud allegations require a timely response, but investigations must also protect sensitive information and respect the rights of those involved.",
    heading: "A well-managed investigation should",
    items: ["Define the purpose, scope and authority.", "Preserve relevant records through authorised channels.", "Restrict access to personnel who need the information.", "Avoid unnecessary collection or disclosure of personal data.", "Maintain an evidence register and document key decisions."],
    closing: "Good investigative practice protects the integrity of findings as well as the individuals involved.",
    sourceLinks: [
      ["Kenya Data Protection Act, section 25", "https://odpc.go.ke/wp-content/uploads/2024/02/TheDataProtectionAct__No24of2019.pdf#page=18"],
    ],
    service: "corporate-investigations",
    interest: "Investigative services",
  },
];

export function findService(slug) { return services.find(x => x.slug === slug); }
export function findArticle(slug) { return articles.find(x => x.slug === slug); }
export function contactHref(interest) { return "/?interest=" + encodeURIComponent(interest) + "#contact"; }

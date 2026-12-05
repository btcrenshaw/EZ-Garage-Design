// All website copy lives here so messaging can be reviewed and edited in one place.
// Source of truth: "EZ Garage Website Info Update" (Version 3, 11/30/2026).

export const CONTACT_EMAIL = 'ASCS@isnweb.com';

// ---------------------------------------------------------------------------
// Navigation and solution architecture
// To add a new industry solution page:
//   1. Add an entry to `solutions` below with status: 'live' and a route.
//   2. Create the page component in src/pages and register it in src/routes.js.
// Entries with status 'planned' appear in the Solutions menu as "Coming soon".
// ---------------------------------------------------------------------------
export const solutions = [
  { id: 'auto-tire-service', label: 'Auto & Tire Service Solutions', status: 'live', blurb: 'Tools, shop supplies and consumables for service locations.' },
  { id: 'oe-solutions', label: 'OE Solutions', status: 'planned', blurb: 'Program-specific tools and equipment for OE service networks.' },
  { id: 'dealership-solutions', label: 'Dealership Solutions', status: 'planned', blurb: 'Purchasing support for dealer service and reconditioning.' },
];

// ---------------------------------------------------------------------------
// HOME
// ---------------------------------------------------------------------------
export const home = {
  intro:
    'EZ Garage is a purchasing and supply chain solution developed by ISN to simplify how businesses source, order and manage tools, equipment and supplies.',
  introSupport:
    'We combine a digital purchasing platform with ISN’s product sourcing, distribution and customer support, so your team spends less time managing purchases and more time running your operations.',

  why: {
    title: 'Purchasing takes more of your day than it should.',
    lead:
      'As a business grows, purchasing tends to grow around it. Each location develops its own way of ordering, its own preferred suppliers and its own idea of the right product. None of it is difficult on its own. Together, it takes time and attention away from the work that matters.',
    points: [
      { k: 'Different ordering processes', v: 'Each location orders in its own way, on its own schedule, through its own accounts.' },
      { k: 'Too many suppliers', v: 'Separate catalogs, shipments, invoices and contacts for every source of product.' },
      { k: 'No common product standard', v: 'Locations buy different products for the same job, making quality and consistency harder to manage.' },
      { k: 'Little visibility', v: 'It is hard to see what was ordered, by whom and what was spent across the business.' },
    ],
    close:
      'EZ Garage brings those activities together, without requiring you to build and manage the purchasing infrastructure yourself.',
  },

  provide: {
    title: 'Technology and the people behind it, working as one solution.',
    lead:
      'EZ Garage is not just an ordering website. It is a purchasing program: a branded purchasing environment with a curated assortment, order processing and visibility, supported by ISN’s sourcing, distribution and customer service.',
    components: [
      {
        id: 'platform',
        title: 'Digital purchasing platform',
        short: 'Where your team orders.',
        body: 'A branded purchasing environment with your approved products, consistent ordering across locations, purchasing controls and visibility into orders and spend.',
        links: 'Gives ISN a clear view of what your locations need, and gives your team one place to order it.',
      },
      {
        id: 'sourcing',
        title: 'Product sourcing and distribution',
        short: 'How products reach you.',
        body: 'ISN sources the tools, equipment and supplies in your catalog and distributes them to your locations, so orders move from request to delivery.',
        links: 'Keeps the catalog stocked with the right products and turns every order on the platform into a delivery.',
      },
      {
        id: 'support',
        title: 'Customer support and program management',
        short: 'Who keeps it running.',
        body: 'Dedicated customer service helps your users with purchasing and order questions, while program management keeps the solution aligned with how your business works.',
        links: 'Connects what happens on the platform with what your business needs next, and improves the program over time.',
      },
    ],
  },

  serve: {
    title: 'Built for businesses that keep vehicles and equipment working.',
    lead: 'Select your type of business to see how EZ Garage supports it.',
    models: [
      { id: 'own', label: 'We buy for our own operations', text: 'Your locations order the products they use every day through one approved purchasing environment, with the controls and visibility you need.' },
      { id: 'resell', label: 'We run a distributor or reseller program', text: 'Your customers or network members order through a managed program branded for your business, with ISN handling sourcing, fulfillment and support behind it.' },
    ],
    segments: [
      {
        id: 'auto-tire',
        label: 'Auto and tire service',
        headline: 'Tools, shop supplies and consumables for service locations.',
        body: 'Give each shop one place to order the wheel weights, valves, repair supplies, tools and equipment it uses every day. Routine orders follow a schedule, urgent needs can be handled quickly, and managers can see what has been purchased.',
        link: 'auto-tire-service',
      },
      {
        id: 'distributors',
        label: 'Tool distributors and automotive retailers',
        headline: 'Managed catalogs and distributed purchasing or reseller programs.',
        body: 'Offer your customers or stores a curated, branded catalog without building the ordering, fulfillment and support behind it. EZ Garage gives your program a consistent purchasing experience across every location it serves.',
      },
      {
        id: 'dealers',
        label: 'Dealerships, OEs and vehicle reconditioning',
        headline: 'Program-specific tools and equipment for dealer and service networks.',
        body: 'Make the tools and equipment specified for your program easy for dealers and service locations to find and order, so the right products reach every location in a consistent way.',
      },
      {
        id: 'fleet',
        label: 'Fleet and heavy-duty operations',
        headline: 'Purchasing support for distributed maintenance operations.',
        body: 'Maintenance teams working across many sites can order approved products through one environment, with purchasing controls that keep spending visible to the people responsible for it.',
      },
      {
        id: 'body',
        label: 'Body and paint operations',
        headline: 'Approved products and supplies for repair and refinishing teams.',
        body: 'Keep repair and refinishing teams supplied with the products your business has approved, ordered consistently across locations and tracked in one place.',
      },
    ],
  },

  partner: {
    title: 'How we partner with you.',
    lead: 'Every program starts with your business, not with a software setup.',
    steps: [
      { id: 'understand', label: 'Understand', body: 'We learn how your business purchases today: who orders, what they order, which suppliers are involved and where the process takes the most time.' },
      { id: 'analyze', label: 'Analyze', body: 'We look for opportunities to standardize products, simplify ordering and bring purchasing activity into clearer view.' },
      { id: 'develop', label: 'Develop', body: 'We shape a solution around your requirements: the approved catalog, the ordering process, the controls and the level of service that fits.' },
      { id: 'implement', label: 'Implement', body: 'We set up your purchasing environment, bring your users and locations on board, and support them as ordering moves to EZ Garage.' },
      { id: 'improve', label: 'Improve', body: 'We continue to review the program with you and improve it over time, as appropriate to its scope.' },
    ],
  },

  levels: {
    title: 'One platform. Two levels of service.',
    lead: 'Choose the level that matches the complexity of your purchasing requirements.',
    essential: { name: 'EZ Garage Essential', tag: 'Simplify & Control', text: 'Simplifies and standardizes purchasing with approved products, consistent ordering and standard purchasing controls.' },
    enterprise: { name: 'EZ Garage Enterprise', tag: 'Connect & Optimize', text: 'Connects purchasing to broader operational and financial goals through configurable workflows, system connectivity and strategic program support.' },
  },
};

// ---------------------------------------------------------------------------
// PLATFORM
// ---------------------------------------------------------------------------
export const platform = {
  heroTitle: 'One purchasing platform. Two levels of service.',
  heroLead:
    'EZ Garage Essential provides a complete digital purchasing solution. EZ Garage Enterprise builds on that foundation with configurable workflows, system connectivity and strategic program support.',
  distinction:
    'The difference between them is the complexity of your requirements, not the size of your business or the number of locations.',
  essentialSummary:
    'A complete digital purchasing solution for businesses that need approved products, consistent ordering and standard purchasing controls.',
  enterpriseSummary:
    'An integrated procurement and strategic solutions partnership for businesses that need configurable workflows, system connectivity and ongoing program improvement.',

  fitQuestions: [
    { id: 'catalog', text: 'Our locations need one approved catalog and a consistent way to order.', level: 'essential' },
    { id: 'approvals', text: 'Purchases should be approved before they are released.', level: 'essential' },
    { id: 'visibility', text: 'We want to track orders, invoices and spend.', level: 'essential' },
    { id: 'systems', text: 'Purchasing needs to connect with our ERP, EDI or procurement system.', level: 'enterprise' },
    { id: 'rules', text: 'We have customer-specific approval rules, hierarchies or billing requirements.', level: 'enterprise' },
    { id: 'optimize', text: 'We want help improving stocking, freight, suppliers and total cost.', level: 'enterprise' },
  ],

  essential: [
    {
      id: 'portal',
      title: 'Branded purchasing portal and approved product catalogs',
      body: 'A customer-branded storefront with a curated, approved catalog, including product content, images, pricing and availability.',
      flow: ['Approved assortment', 'Your branded portal', 'Your users'],
    },
    {
      id: 'ordering',
      title: 'Multi-location ordering and standard purchasing workflows',
      body: 'Users at every location purchase through a common platform, build carts and use standard automated purchasing workflows, including scheduled ordering where configured.',
      flow: ['Location carts', 'Scheduled order', 'Order processed'],
    },
    {
      id: 'approvals',
      title: 'User permissions and purchasing approvals',
      body: 'Standard user roles, permissions and location-specific purchasing controls. Approval workflows route purchases for review.',
      flow: ['Cart submitted', 'Routed to approver', 'Order released'],
    },
    {
      id: 'visibility',
      title: 'Order tracking, invoicing and spend visibility',
      body: 'Track orders, access invoicing and review standard spend reporting.',
      flow: ['Order placed', 'Status and invoice', 'Spend reporting'],
    },
    {
      id: 'service',
      title: 'Customer service support',
      body: 'Dedicated customer service to assist users with purchasing and order-related questions.',
      flow: ['User question', 'ISN customer service', 'Resolved'],
    },
  ],

  enterpriseNote:
    'Enterprise includes the Essential purchasing foundation and adds the ability to configure the program around more complex customer processes.',
  enterpriseScope:
    'Enterprise configurations are subject to customer requirements, technical discovery and agreed program scope. Not every integration or service is automatically included.',
  enterprise: [
    { id: 'governance', title: 'Configurable governance and reporting', body: 'Configurable user hierarchies, access, location controls and spend reporting, with enterprise program governance and customer-specific approval rules.' },
    { id: 'integration', title: 'ERP, EDI and punchout integrations', body: 'ERP and EDI connections, Coupa punchout and customer-specific product cross-references, subject to technical discovery and scope.' },
    { id: 'automation', title: 'Advanced purchasing workflows and automation', body: 'Configurable cart and order processing, scheduled releases, pricing and freight rules, custom billing and reconciliation.' },
    { id: 'optimization', title: 'Inventory, supplier and freight optimization', body: 'Evaluate inventory and stocking strategies, supplier onboarding, order consolidation and freight opportunities.' },
    { id: 'program', title: 'Strategic program management and continuous improvement', body: 'Dedicated program resources, performance reviews and continuous improvement focused on spend and total cost of ownership.' },
  ],

  value: {
    title: 'How the platform and ISN work together.',
    lead: 'Select an area to see how it contributes to the overall solution.',
    areas: [
      {
        id: 'simplify', label: 'Simplify', line: 'Centralize purchasing and standardize products.',
        platform: 'One purchasing environment and one approved catalog for every user and location.',
        isn: 'ISN sources and curates the assortment so the right products are available to order.',
        result: 'Fewer places to order from and more consistent products across the business.',
      },
      {
        id: 'control', label: 'Control', line: 'Establish permissions, approvals and spend visibility.',
        platform: 'User roles, location controls and approval workflows decide who can buy what, and when a purchase needs review.',
        isn: 'ISN helps set up the controls that match how your business already makes purchasing decisions.',
        result: 'Better oversight before orders are released, and a clear record afterward.',
      },
      {
        id: 'connect', label: 'Connect', line: 'Connect purchasing, fulfillment and existing business systems.',
        platform: 'Orders flow from the platform to fulfillment and, where scoped, to your ERP, EDI or procurement systems.',
        isn: 'ISN fulfillment moves purchases from request to delivery.',
        result: 'Purchasing that fits into the way the rest of your business already runs.',
      },
      {
        id: 'optimize', label: 'Optimize', line: 'Improve stocking, freight, product selection and total cost.',
        platform: 'Purchasing data shows what is ordered, where and how often.',
        isn: 'ISN uses that view to identify opportunities in stocking, freight, assortment and total cost over time.',
        result: 'A program that keeps getting better, not one that is set up once and left alone.',
      },
    ],
  },

  // Complete comparison matrix from the source document.
  matrix: [
    ['Branded EZ Garage portal', 'Included', 'Included'],
    ['Curated, approved product catalog', 'Included', 'Included'],
    ['Multi-location ordering', 'Included', 'Included'],
    ['Approval workflows', 'Included', 'Included'],
    ['Order tracking and invoicing', 'Included', 'Included'],
    ['Customer service support', 'Included', 'Included'],
    ['User roles and permissions', 'Standard', 'Configurable'],
    ['Spend reporting', 'Standard', 'Configurable'],
    ['Location-specific procurement controls', 'Standard', 'Configurable'],
    ['Enterprise program governance', '—', 'Included'],
    ['ERP / EDI integrations', '—', 'Configurable'],
    ['Automated purchasing workflows', 'Standard', 'Configurable'],
    ['Custom billing and reconciliation', '—', 'Configurable'],
    ['Inventory and stocking optimization', '—', 'Configurable'],
    ['Order and supplier consolidation', '—', 'Configurable'],
    ['Spend and total cost optimization', '—', 'Configurable'],
    ['Dedicated program management', '—', 'Configurable'],
  ],
};

// Industry solution page content lives in src/data/solutions/<solution-id>.js
export { default as autoTire } from './solutions/auto-tire-service.js';

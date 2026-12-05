// Auto & Tire Service solution page content.
// Each industry solution has its own file like this one. The challenge list
// drives the reusable ChallengeExplorer component: add, remove or edit
// challenges here and the page updates without code changes.
//
// Challenge fields:
//   id         unique key
//   label      short name shown in the list
//   challenge  the operational challenge
//   how        how EZ Garage addresses it
//   means      what it means for the customer
//   level      'essential' or 'enterprise' (used by "Configure your solution")
//   note       optional qualifier shown under "How EZ Garage helps"
// ---------------------------------------------------------------------------
const autoTire = {
  heroTitle: 'Your shops should focus on service. Not purchasing.',
  heroLead:
    'Keep your team focused on servicing vehicles with a simpler way to order the tools, equipment and everyday supplies your shops need. EZ Garage helps you manage purchasing without adding unnecessary work to your day.',

  // Challenge-and-solution matrix from the source document.
  challenges: [
    {
      id: 'time', label: 'Too much time spent ordering',
      challenge: 'Too much time is spent ordering from different suppliers.',
      how: 'One curated catalog for approved products. Managers build carts and schedule routine orders.',
      means: 'Less time placing routine orders.',
      level: 'essential',
    },
    {
      id: 'supplies', label: 'Running low on everyday shop supplies',
      challenge: 'Shops run low on everyday supplies.',
      how: 'Scheduled replenishment ordering with rush-order flexibility.',
      note: 'Tailored stocking strategies are available where included in an Enterprise program scope.',
      means: 'A more consistent ordering routine and a way to handle urgent needs.',
      level: 'essential',
    },
    {
      id: 'consistency', label: 'Inconsistent products across locations',
      challenge: 'Different locations buy different products.',
      how: 'Standardized catalogs aligned with your approved safety and quality requirements.',
      means: 'More consistent products and purchasing practices.',
      level: 'essential',
    },
    {
      id: 'spend', label: 'Managing purchasing spend and approvals',
      challenge: 'Purchases exceed budgets or bypass approvals.',
      how: 'Purchasing permissions and approval workflows route orders above defined thresholds to designated leaders before they are processed.',
      means: 'Better oversight before orders are released.',
      level: 'essential',
    },
    {
      id: 'tracking', label: 'Tracking orders and purchases',
      challenge: 'It is hard to track what was ordered or spent.',
      how: 'Order tracking, invoicing and spend reporting by location or user, as configured.',
      means: 'Less time chasing order details and clearer spending records.',
      level: 'essential',
    },
    {
      id: 'suppliers', label: 'Managing multiple suppliers and shipments',
      challenge: 'There are too many shipments and suppliers to manage.',
      how: 'Where appropriate, EZ Garage Enterprise supports supplier and order consolidation, freight optimization and tailored stocking strategies.',
      means: 'Fewer purchasing touchpoints and opportunities to reduce total cost.',
      level: 'enterprise',
      note: 'EZ Garage Enterprise, subject to program scope.',
    },
  ],

  productsTitle: 'The right products for the work you do.',
  productsLead:
    'From tire changer wear parts to everyday repair supplies, EZ Garage brings the products your team uses into a single approved purchasing environment, with a focus on everything around the wheel that your shops buy to use.',
  products: [
    { id: 'changer', name: 'Tire changer wear parts', examples: ['Duckheads', 'Mounting brackets', 'Clamp protection', 'Hardware'] },
    { id: 'weights', name: 'Wheel weights', examples: ['Clip-on weights', 'Adhesive weights', 'Storage'] },
    { id: 'tpms', name: 'TPMS and valves', examples: ['Sensors', 'Service kits', 'Snap-in valves', 'Clamp-in valves', 'Caps and cores'] },
    { id: 'air', name: 'Inflation and air', examples: ['Digital inflators', 'Stick inflators', 'Air chucks'] },
    { id: 'brake', name: 'Brake service', examples: ['Brake lathe accessories'] },
    { id: 'tools', name: 'Tire service tools', examples: ['General service tools', 'Hubcap tools', 'Brushing and cleaning tools'] },
    { id: 'repair', name: 'Tire repair supplies', examples: ['Chemicals', 'Plugs', 'Repair units', 'Kits', 'Tools and equipment'] },
    { id: 'lifts', name: 'Lifts and equipment', examples: ['Lifts', 'Tire changers', 'Tire balancers', 'Equipment repair parts'] },
  ],

  networkTitle: 'Support for one shop or a growing network.',
  networkLead:
    'Whether you manage one shop or a network of locations, we can discuss the purchasing process that fits your business.',
  network: [
    { id: 'shop', title: 'Standard purchasing, for one shop or many', level: 'EZ Garage Essential', body: 'One approved catalog, scheduled and rush ordering, standard approvals and clear order visibility, supported by ISN customer service. Suitable for a single shop or a large network with straightforward requirements.' },
    { id: 'network', title: 'More advanced enterprise configurations', level: 'EZ Garage Enterprise', body: 'For larger or more complex operations, Enterprise can connect purchasing to existing systems and support more advanced inventory, supplier and cost-management strategies.' },
  ],
};

export default autoTire;

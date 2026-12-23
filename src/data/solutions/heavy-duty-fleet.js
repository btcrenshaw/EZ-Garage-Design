// Heavy-Duty & Fleet Solutions page content.
// Copy follows Brandon's page brief (Dec 23, 2026). The hero, technician and
// van photos were supplied by Brandon. Product categories are
// representative solution areas, not a statement of specific availability.
//
// To add a photo: drop the file in src/assets/heavy-duty, import it below and
// set `photo` and `alt` on the segment or kit. Segment cards are text only until
// licensed photos are supplied (Brandon, Dec 23, 2026).
// ---------------------------------------------------------------------------
import technician from '../../assets/heavy-duty/fleet-technician.webp';
import vans from '../../assets/heavy-duty/fleet-vans.webp';

const heavyDuty = {
  heroTitle: 'Keep Your Fleet Moving.',
  heroSub: 'Simplified purchasing. Standardized equipment. Solutions built around your operations.',
  heroLead:
    'EZ Garage helps fleet operators and heavy-duty service organizations consolidate suppliers, standardize tools and equipment, and simplify procurement across their maintenance network. From individual service facilities to complex national operations, our solutions are designed around how your business operates and purchases.',

  challengesTitle: 'Your Technicians Should Spend Their Time Maintaining Vehicles, Not Managing Vendors.',
  challengesPhoto: { src: technician, alt: 'Technician working in the engine bay of a commercial truck' },
  challengesLead:
    'Fleet organizations are under pressure to keep vehicles available, manage operating costs and support consistent maintenance across every location. Better purchasing takes some of that weight off your shops.',
  challenges: [
    { id: 'costs', icon: 'cost', label: 'Rising maintenance and operating costs', how: 'Supplier consolidation and standardized purchasing' },
    { id: 'downtime', icon: 'clock', label: 'Vehicle downtime', how: 'Simplified access to maintenance tools and equipment' },
    { id: 'productivity', icon: 'wrench', label: 'Technician productivity', how: 'Less time spent sourcing products and managing suppliers' },
    { id: 'decentralized', icon: 'sites', label: 'Decentralized purchasing', how: 'Configured purchasing programs and approved product assortments' },
    { id: 'inconsistent', icon: 'cabinet', label: 'Inconsistent shop equipment', how: 'Standardized tooling and equipment packages' },
    { id: 'fragmentation', icon: 'merge', label: 'Supplier fragmentation', how: 'Consolidated sourcing and purchasing' },
    { id: 'expansion', icon: 'bay', label: 'Facility expansion', how: 'Customized facility and service bay equipment kits' },
    { id: 'admin', icon: 'forms', label: 'Administrative complexity', how: 'Simplified purchasing and integrated procurement workflows' },
    { id: 'visibility', icon: 'report', label: 'Limited purchasing visibility', how: 'Program governance and purchasing reporting' },
  ],

  segmentsTitle: 'Built for the Businesses That Keep Commercial Vehicles Moving.',
  // photo: null shows a text-only card.
  segments: [
    {
      id: 'private', title: 'Commercial & Private Fleets', photo: null, alt: '',
      body: 'Transportation, logistics, dedicated carriage, distribution and private fleet organizations operating internal maintenance facilities.',
      focus: ['Maintenance purchasing standardization', 'Multi-location procurement', 'Recurring shop supplies', 'Fleet equipment programs'],
    },
    {
      id: 'service', title: 'Truck & Trailer Service Networks', photo: null, alt: '',
      body: 'Commercial vehicle dealerships, national service organizations, heavy-duty repair facilities and independent truck and trailer maintenance operations.',
      focus: ['Specialty tools and equipment', 'Service bay standardization', 'Technician tool programs', 'Facility equipment packages'],
    },
    {
      id: 'leasing', title: 'Fleet Leasing & Rental', photo: null, alt: '',
      body: 'Organizations managing commercial vehicle maintenance across geographically distributed rental and leasing networks.',
      focus: ['Standardized maintenance equipment', 'Consistent purchasing programs', 'Facility expansion', 'Recurring operational supplies'],
    },
    {
      id: 'roadside', title: 'Travel Centers & Roadside Service', photo: null, alt: '',
      body: 'Commercial tire service organizations, truck travel centers, roadside assistance providers and mobile maintenance operations.',
      focus: ['Wheel and tire service equipment', 'Mobile service vehicle builds', 'Portable tools and equipment', 'Standardized service capabilities'],
    },
    {
      id: 'municipal', title: 'Municipal & Specialty Fleets', photo: null, alt: '',
      body: 'Waste management, utilities, public transportation, government and vocational fleet organizations.',
      focus: ['Approved purchasing programs', 'Specialized maintenance equipment', 'Purchasing controls', 'Facility and vehicle equipment standardization'],
    },
    {
      id: 'equipment', title: 'Heavy Equipment & Industrial Fleets', photo: null, alt: '',
      body: 'Construction, equipment rental, industrial maintenance and heavy equipment service organizations.',
      focus: ['Heavy-duty tools and equipment', 'Mobile maintenance operations', 'Specialty service applications', 'Recurring maintenance supplies'],
    },
  ],

  // Order matches the numbered points on the service bay drawing.
  productsTitle: 'The Tools and Equipment Behind Your Maintenance Operations.',
  productsLead: 'Select a point in the service bay, or a category, to see the types of products it takes to do the work.',
  products: [
    { id: 'wheel', name: 'Wheel, Tire & Wheel-End Service', examples: ['Commercial tire service equipment', 'Wheel handling equipment', 'Torque tools', 'Inflation equipment', 'Wheel-end service tools', 'Commercial TPMS service tools'] },
    { id: 'lifting', name: 'Lifting & Vehicle Support', examples: ['Heavy-duty vehicle lifts', 'Hydraulic jacks', 'Vehicle support stands', 'Transmission jacks', 'Component handling equipment'] },
    { id: 'diagnostics', name: 'Diagnostics & Electrical', examples: ['Commercial vehicle diagnostic tools', 'Battery testing and charging equipment', 'Electrical troubleshooting tools', 'Inspection and testing equipment'] },
    { id: 'tools', name: 'Technician Tools & Specialty Service', examples: ['Professional hand tools', 'Pneumatic and cordless power tools', 'Torque equipment', 'Diesel specialty tools', 'Brake and suspension service tools'] },
    { id: 'fluid', name: 'Fluid Management & Preventive Maintenance', examples: ['Lubrication equipment', 'Fluid dispensing equipment', 'Pumps and drains', 'Fluid handling systems', 'Preventive maintenance tools'] },
    { id: 'shop', name: 'Shop Equipment & Infrastructure', examples: ['Tool storage', 'Workstations', 'Compressed air equipment', 'Welding equipment', 'Material handling', 'General facility equipment'] },
    { id: 'mro', name: 'Safety, Consumables & MRO', examples: ['Personal protective equipment', 'Abrasives', 'Shop supplies', 'Spill management', 'Cleaning and maintenance supplies', 'Recurring operational consumables'] },
    { id: 'mobile', name: 'Mobile & Field Service', examples: ['Portable tools and equipment', 'Mobile lifting solutions', 'Field diagnostic equipment', 'Service vehicle tooling', 'Portable power equipment'] },
  ],

  kittingTitle: 'Customized Kitting. Built Around Your Operations.',
  kittingLead:
    'From a single service vehicle to an entire maintenance facility, EZ Garage develops customized tools and equipment kits aligned with your operational requirements.',
  kittingBody:
    'We bring together product selection, supplier sourcing, procurement, kitting and coordinated fulfillment to help organizations simplify deployment, establish consistent equipment standards and create repeatable programs that scale with their business.',
  kittingSteps: ['Product selection', 'Supplier sourcing', 'Procurement', 'Kitting', 'Coordinated fulfillment'],
  // photo: null shows the line drawing named in `art` until a photo is supplied.
  kits: [
    {
      id: 'vehicle', title: 'Fleet & Service Vehicle Builds', photo: vans, alt: 'Row of white service vans parked side by side',
      body: 'Customized tools and equipment packages configured around commercial fleet builds, mobile service vehicles, field maintenance operations and specific vehicle requirements.',
      points: ['Vehicle-specific equipment packages', 'Customized bills of materials', 'Standardized tooling across fleet builds', 'Consolidated sourcing across manufacturers', 'Repeatable purchasing and deployment programs'],
    },
    {
      id: 'facility', title: 'New Facility & Shop Deployment', art: 'facility', photo: null,
      body: 'Comprehensive equipment packages configured around the operational requirements of new maintenance facilities, service centers and shop expansions.',
      points: ['Facility-specific equipment requirements', 'Standardized equipment packages', 'Multi-vendor sourcing and consolidation', 'Coordinated fulfillment', 'Repeatable facility deployment programs'],
    },
  ],
};

export default heavyDuty;

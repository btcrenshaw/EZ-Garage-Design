// About Us page content. Copy supplied and approved by Brandon (Dec 11, 2026).
// ISN figures verified against https://isnweb.com/about-us/ on Dec 11, 2026.

export const about = {
  heroTitle: 'Built on Experience. Focused on Your Business.',
  heroLead:
    'Powered by ISN, EZ Garage builds upon decades of automotive aftermarket experience, bringing together industry expertise, technology, distribution capabilities and dedicated people to support the businesses we serve.',

  experience: {
    title: 'The Experience Behind EZ Garage',
    paragraphs: [
      'Established in 1985, Integrated Supply Network has built its business around serving the automotive aftermarket through product expertise, distribution capabilities and long-standing customer relationships.',
      'Through decades of industry experience, manufacturer partnerships and investment in distribution and technology, ISN has developed a deep understanding of the businesses that depend on its products and services.',
      'EZ Garage builds upon this foundation, extending ISN’s capabilities beyond traditional distribution to provide a more connected purchasing solution.',
    ],
    statsLabel: 'ISN at a glance',
    statsNote: 'Integrated Supply Network corporate figures, as published on isnweb.com.',
    stats: [
      { value: '1985', label: 'Year established' },
      { value: '200,000+', label: 'Products' },
      { value: '500+', label: 'Manufacturers' },
      { value: '25,000+', label: 'Customers' },
    ],
    link: { label: 'Learn More About ISN', href: 'https://isnweb.com/about-us/' },
  },

  story: {
    title: 'Built Around the Needs of Our Customers',
    lead:
      'What began as an effort to simplify purchasing has evolved into a broader solution that connects products, technology, distribution and dedicated account support.',
    close:
      'Today, EZ Garage continues to evolve alongside the businesses we serve, recognizing that purchasing requirements, operational challenges and opportunities differ from one customer to another.',
    // Only the 2018 milestone carries a confirmed date.
    steps: [
      { mark: '2018', title: 'The Beginning', body: 'EZ Garage was developed to support automotive wheel and tire service facilities.' },
      { mark: null, title: 'Expansion Through Customer Partnerships', body: 'Successful integrations and continuous enhancements supported expansion across automotive distribution, wheel and tire service, and collision repair.' },
      { mark: null, title: 'A More Connected Solution', body: 'EZ Garage evolved beyond purchasing technology to incorporate dedicated account management, prescriptive solutions and broader operational support.' },
      { mark: 'Today', title: 'Today and Beyond', body: 'Continuous investment in our platform, people and capabilities allows EZ Garage to support increasingly diverse and complex customer requirements.' },
    ],
  },

  people: {
    title: 'Technology Enables. People Make the Difference.',
    paragraphs: [
      'Our technology is an important part of what we provide, but our people are at the center of how we serve.',
      'Through dedicated account management, industry expertise and a consultative approach, our teams work alongside customers to understand their operations and develop prescriptive solutions that address their specific business needs.',
      'Our responsibility extends beyond supplying products. We work with our partners to identify opportunities to improve purchasing practices, reduce total cost of ownership and simplify the way their businesses operate.',
    ],
    impactLabel: 'Where our people work alongside customers',
    impact: [
      'Reducing total cost of ownership',
      'Consolidating suppliers and purchasing needs',
      'Improving purchasing and operational behavior',
      'Standardizing operations across locations',
      'Simplifying purchasing processes',
      'Delivering dedicated, world-class customer service',
    ],
  },

  // Leadership perspectives. Add a second entry here once a quote is approved;
  // set `photo` to an imported image once an approved headshot is supplied.
  leadershipTitle: 'A Perspective From Our Leadership',
  leaders: [
    {
      id: 'crenshaw',
      quote:
        'Some of the most valuable conversations we have with customers have very little to do with the products we sell. They are about how their businesses operate, where they spend their time and what makes their jobs more difficult. Those conversations continue to shape what EZ Garage is today and what we want it to become.',
      name: 'Brandon Crenshaw',
      role: 'Vice President, Strategic Accounts & Supply Chain Solutions',
      photo: null,
    },
  ],

  name: {
    title: 'Purchasing Should Be Easy.',
    paragraphs: [
      'Some of the most consistent feedback our account managers receive in the field is that EZ Garage delivers exactly what its name suggests: it’s easy.',
      'That simplicity is intentional. Behind the platform are dedicated people, industry expertise and capabilities working together to reduce the complexity of purchasing and help our customers focus on running their businesses.',
      'Whether through our Essential solution, designed for smaller and more localized businesses, or our Enterprise solution, configured to support complex purchasing and operational requirements, our purpose remains the same: to serve our partners.',
    ],
  },

  portfolio: {
    title: 'Part of Something Bigger',
    paragraphs: [
      'Through ISN, EZ Garage is part of the broader iLink26 portfolio of companies, bringing together established organizations with experience across the automotive aftermarket.',
      'The portfolio represents a broad range of industry expertise, product knowledge, distribution experience and customer relationships across automotive tools and equipment, paint, body, refinishing and related markets.',
      'This connection reinforces our long-term commitment to the automotive aftermarket and the businesses we serve.',
    ],
    // Set to the imported official iLink26 Portfolio Companies graphic once supplied.
    // The section shows no image until then.
    graphic: null,
    links: [
      { label: 'Integrated Supply Network', href: 'https://isnweb.com/about-us/' },
      { label: 'National Oak Distributors', href: 'https://nationaloak.com/company/' },
    ],
  },

  closing: {
    title: 'Your Business. Our Commitment.',
    paragraphs: [
      'Every business operates differently. Our commitment is to understand those differences, develop solutions that align with our customers’ needs and continue evolving alongside them.',
      'Through our people, products, technology and industry experience, EZ Garage is here to serve our partners and build relationships that extend beyond the individual purchase.',
    ],
    cta: 'Connect With Our Team',
  },
};

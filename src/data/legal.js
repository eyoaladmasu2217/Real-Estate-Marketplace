export const legalGuides = [
  {
    id: 'title',
    category: 'Ownership',
    icon: 'shield',
    title: 'How to verify a title deed before you pay',
    summary:
      'In Addis Ababa, urban land is held under a leasehold system. What you are really buying is the building, the condominium unit and the registered lease/title rights attached to it.',
    readTime: '6 min read',
    points: [
      'Request the title deed (የንብረት ማረጋገጫ) and the cadastral map (ካርታ) for the exact unit.',
      'Verify the seller’s name and ID against the registered owner at the sub-city land administration office.',
      'Confirm there is no mortgage, court attachment or pending dispute registered against the property.',
      'For condominiums, check the unit number, floor, share of common area and the association’s bylaws.',
      'Never rely on a photocopy alone — verify the original at the land office with a lawyer present.',
    ],
  },
  {
    id: 'contract',
    category: 'Contracts',
    icon: 'file',
    title: 'The contracts you will sign — and what to check',
    summary:
      'Most Ethiopian property transactions use a written contract of sale, but off-plan purchases add a reservation agreement and payment schedule. Each document protects different rights.',
    readTime: '8 min read',
    points: [
      'Contract of sale (የሽያጭ ውል): must identify the parties, the unit, the price, payment dates and handover date.',
      'Reservation agreement: clarify whether the deposit is refundable and what happens if financing fails.',
      'Installment agreement: specify penalties for late payment and the buyer’s remedies if construction is delayed.',
      'Condominium bylaws: cover service charges, shared spaces, parking and rules on renting out your unit.',
      'Register the final contract and transfer at the relevant sub-city office; an unregistered transfer is weak evidence of ownership.',
    ],
  },
  {
    id: 'costs',
    category: 'Taxes & fees',
    icon: 'receipt',
    title: 'The real cost of buying: taxes and fees',
    summary:
      'The advertised price is rarely the final amount. Budget for transfer tax, capital gains tax where applicable, registration fees, legal fees and service charges.',
    readTime: '5 min read',
    points: [
      'Transfer tax is generally charged as a percentage of the declared property value at the time of transfer.',
      'Capital gains tax may apply to the seller on the gain from the sale; confirm who bears it in the contract.',
      'Registration and cadastral fees are paid at the land administration office.',
      'Legal fees for title search, contract drafting and representation are usually a separate cost.',
      'For new condominiums, confirm the advance service-charge deposit and any connection fees for water and power.',
    ],
  },
  {
    id: 'offplan',
    category: 'Off-plan',
    icon: 'building',
    title: 'Buying off-plan without losing your money',
    summary:
      'Off-plan apartments can be excellent value, but you are paying before the building exists. Structure the deal so your money is protected at every milestone.',
    readTime: '7 min read',
    points: [
      'Check the developer’s licence, completed projects and reputation with existing owners.',
      'Ask for the building permit, approved drawings and the exact unit specification you are buying.',
      'Tie payments to construction milestones rather than calendar dates where possible.',
      'Ask whether payments are held in escrow or backed by a bank guarantee.',
      'Include a late-handover clause with penalties, and a clear refund mechanism if the project stalls.',
    ],
  },
  {
    id: 'condo',
    category: 'Condominium',
    icon: 'layers',
    title: 'Condominium ownership and shared costs',
    summary:
      'When you buy a condominium unit you own your unit and share the common areas. The condominium association manages the building — and sets the service charge.',
    readTime: '5 min read',
    points: [
      'Understand your share of common areas and how voting works in the association.',
      'Review the service charge history and what it covers: security, cleaning, elevators, generators, water pumps.',
      'Check the reserve fund and whether major repairs have been planned or deferred.',
      'Ask how disputes between owners and the management committee are resolved.',
      'Confirm the rules on short-term rentals, pets, parking and alterations.',
    ],
  },
  {
    id: 'diaspora',
    category: 'Diaspora',
    icon: 'globe',
    title: 'Buying from abroad with a power of attorney',
    summary:
      'Many diaspora buyers purchase remotely. A properly prepared and registered power of attorney lets a trusted representative sign and register documents on your behalf.',
    readTime: '6 min read',
    points: [
      'Have the power of attorney prepared and authenticated at the Ethiopian embassy or consulate in your country.',
      'Specify exact powers: to negotiate, sign the sale contract, pay taxes and register the transfer.',
      'Choose a representative with no conflict of interest, and require written approval for major decisions.',
      'Ask your lawyer for video walkthroughs and scanned originals of every document before signing.',
      'Keep a complete file of receipts, contracts and registrations — and verify the title again after transfer.',
    ],
  },
]

export const contractTypes = [
  {
    name: 'Contract of Sale',
    amharic: 'የሽያጭ ውል',
    description:
      'The main transfer document. It names the parties, the unit, price, payment schedule, handover date and warranties.',
  },
  {
    name: 'Reservation Agreement',
    amharic: 'የቦታ ማስያዣ ውል',
    description:
      'Locks a unit and price before the full contract. Check whether the deposit is refundable and under what conditions.',
  },
  {
    name: 'Installment Agreement',
    amharic: 'የክፍያ መርሃግብር',
    description:
      'Sets down payment, monthly amounts, interest (if any), late-payment penalties and remedies for delay.',
  },
  {
    name: 'Lease Agreement',
    amharic: 'የኪራይ ውል',
    description:
      'Used for rentals. Should state rent, advance months, service charge, notice period and who handles repairs.',
  },
  {
    name: 'Power of Attorney',
    amharic: 'የውክልና ስልጣን',
    description:
      'Allows a representative to act for you, especially for diaspora buyers. Must be specific and properly authenticated.',
  },
  {
    name: 'Condominium Bylaws',
    amharic: 'የጋራ ቤት ደንብ',
    description:
      'Rules for shared areas, service charges, management and disputes. Read before buying into any building.',
  },
]

export const documentChecklist = [
  'Title deed (የንብረት ማረጋገጫ)',
  'Cadastral map / site plan (ካርታ)',
  'Seller’s valid ID and proof of ownership',
  'Sale contract with unit, price and handover date',
  'Building permit and approved drawings (off-plan)',
  'Condominium bylaws and service-charge schedule',
  'Tax clearance and transfer-tax receipts',
  'Mortgage or encumbrance clearance',
  'Receipts for every payment you make',
  'Registered power of attorney (if buying remotely)',
]

export const legalFaqs = [
  {
    q: 'Can foreigners buy property in Addis Ababa?',
    a: 'Ethiopian law generally restricts land and immovable property ownership by foreign nationals. Foreigners and foreign-owned companies often use long-term leases or invest through permitted structures. Rules change — always confirm the current position with a licensed Ethiopian lawyer before paying any deposit.',
  },
  {
    q: 'Is a title deed enough to prove ownership?',
    a: 'A title deed is essential, but it is not the whole picture. You should also verify the cadastral map, check for mortgages or court attachments, confirm the seller’s identity and ensure the transfer is registered at the sub-city land administration office.',
  },
  {
    q: 'Who pays transfer tax — buyer or seller?',
    a: 'By practice the buyer usually covers transfer and registration costs, while capital gains tax is a seller obligation. The contract should state clearly who bears each tax. Confirm the current rates at the relevant sub-city revenue office.',
  },
  {
    q: 'What should a deposit agreement say?',
    a: 'It should state the unit, the total price, the deposit amount, whether it is refundable, the deadline for signing the full contract, and what happens if either side withdraws or financing fails.',
  },
  {
    q: 'How do I protect myself when buying off-plan?',
    a: 'Verify the developer and building permit, tie payments to construction milestones, ask about escrow or bank guarantees, include late-handover penalties, and have a lawyer review every document before you sign.',
  },
  {
    q: 'Do I need a lawyer if the developer has one?',
    a: 'Yes. The developer’s lawyer represents the developer. An independent lawyer represents your interests: title verification, contract review, tax planning and registration. It is one of the best investments you can make in the purchase.',
  },
]

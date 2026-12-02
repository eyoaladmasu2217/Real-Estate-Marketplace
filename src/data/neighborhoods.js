export const neighborhoods = [
  {
    id: 'bole',
    name: 'Bole',
    subcity: 'Bole Sub-city',
    image:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1000&q=80',
    tagline: 'The city’s commercial heart — and its most connected address.',
    avgPricePerSqm: 168000,
    walkScore: 88,
    transitScore: 84,
    traffic: 'Moderate',
    bestFor: ['Professionals', 'Diaspora', 'Investors'],
    summary:
      'Bole mixes embassies, malls, cafés and some of Addis’s best-known apartment towers. You are minutes from Bole Airport, the corniche and the main Bole Road corridor, with ride-hailing available at almost any hour.',
    highlights: ['Bole Airport', 'Bole Road', 'Getu Commercial Center', 'Edna Mall', 'Embassies'],
  },
  {
    id: 'old-airport',
    name: 'Old Airport',
    subcity: 'Bole Sub-city',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    tagline: 'Leafy, low-rise and quietly premium.',
    avgPricePerSqm: 195000,
    walkScore: 74,
    transitScore: 70,
    traffic: 'Low',
    bestFor: ['Families', 'Villas', 'Quiet living'],
    summary:
      'Old Airport is one of Addis’s calmest inner neighborhoods: wide streets, mature trees and detached villas behind private gates. It is still close enough to Bole and Kazanchis for a short commute.',
    highlights: ['Old Airport Road', 'British Embassy area', 'Sarbet links', 'Quiet compounds', 'Private schools'],
  },
  {
    id: 'cmc',
    name: 'CMC',
    subcity: 'Bole Sub-city',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
    tagline: 'Planned streets, family apartments and easy access east.',
    avgPricePerSqm: 128000,
    walkScore: 68,
    transitScore: 72,
    traffic: 'Moderate',
    bestFor: ['Families', 'First-time buyers', 'Commuter access'],
    summary:
      'CMC is a large planned residential area with schools, shops and growing apartment supply. The CMC–Megenagna road connects you quickly to the eastern business district, though rush hour can be slow.',
    highlights: ['CMC Road', 'Megenagna link', 'Schools', 'Family compounds', 'Shops'],
  },
  {
    id: 'ayat',
    name: 'Ayat',
    subcity: 'Bole Sub-city',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
    tagline: 'Green, planned and built for growing families.',
    avgPricePerSqm: 92000,
    walkScore: 58,
    transitScore: 60,
    traffic: 'Low',
    bestFor: ['First-time buyers', 'Families', 'Affordable living'],
    summary:
      'Ayat is one of Addis’s original planned communities, with schools, health centres and markets inside the neighborhood. Apartments here offer more space per birr, at the cost of a longer commute to the centre.',
    highlights: ['Ayat Ville', 'Schools', 'Health centre', 'Green spaces', 'Local markets'],
  },
  {
    id: 'summit',
    name: 'Summit',
    subcity: 'Bole Sub-city',
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1000&q=80',
    tagline: 'New towers, fresh air and panoramic city views.',
    avgPricePerSqm: 135000,
    walkScore: 62,
    transitScore: 66,
    traffic: 'Moderate',
    bestFor: ['New builds', 'Views', 'Young professionals'],
    summary:
      'Summit sits on higher ground east of Megenagna, with newer apartment complexes and views across the city. You get modern buildings and parking, with a drive or minibus ride to the main business districts.',
    highlights: ['Summit Road', 'Megenagna access', 'New towers', 'Cafés', 'City views'],
  },
  {
    id: 'sarbet',
    name: 'Sarbet',
    subcity: 'Nifas Silk-Lafto Sub-city',
    image:
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=80',
    tagline: 'Central, connected and full of everyday convenience.',
    avgPricePerSqm: 156000,
    walkScore: 82,
    transitScore: 80,
    traffic: 'Moderate',
    bestFor: ['Renters', 'Families', 'Proximity to centre'],
    summary:
      'Sarbet puts you between the city centre, Old Airport and the Sarbet–Meskel corridor. Shops, cafés, hospitals and schools are within walking distance, and main-road connections are strong.',
    highlights: ['Sarbet main road', 'Shops', 'Hospitals', 'Schools', 'Meskel link'],
  },
  {
    id: 'gerji',
    name: 'Gerji',
    subcity: 'Bole Sub-city',
    image:
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1000&q=80',
    tagline: 'A practical base between Megenagna and the airport.',
    avgPricePerSqm: 122000,
    walkScore: 66,
    transitScore: 74,
    traffic: 'Moderate',
    bestFor: ['Renters', 'Airport access', 'Value'],
    summary:
      'Gerji is a mixed residential and commercial area with strong transport links. Its location between Megenagna and Bole Airport makes it popular with airline staff, NGO workers and families.',
    highlights: ['Gerji Road', 'Airport access', 'Shops', 'Schools', 'Minibus lines'],
  },
  {
    id: 'lebu',
    name: 'Lebu',
    subcity: 'Nifas Silk-Lafto Sub-city',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80',
    tagline: 'Affordable entry into the southern corridor.',
    avgPricePerSqm: 86000,
    walkScore: 52,
    transitScore: 58,
    traffic: 'Low',
    bestFor: ['First-time buyers', 'Value', 'Growth'],
    summary:
      'Lebu is a fast-growing southern neighborhood with compact apartments and lower entry prices. Infrastructure is improving, but a car or ride-hailing is useful for daily errands.',
    highlights: ['Lebu Mebrat', 'Local markets', 'New developments', 'Schools', 'Southern corridor'],
  },
]

export const getNeighborhood = (id) => neighborhoods.find((n) => n.id === id)

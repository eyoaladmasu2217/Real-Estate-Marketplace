export const areaSurroundings = {
  bole: {
    terminals: [
      { name: 'Bole minibus & taxi line', type: 'Minibus & taxi', km: 0.2, walk: 3 },
      { name: 'Bole Road airport link bus', type: 'Airport link', km: 0.5, walk: 7 },
    ],
    parking: [
      { name: 'Getu Commercial Center parking', type: 'Paid public lot', km: 0.4, walk: 6 },
      { name: 'Edna Mall parking', type: 'Paid public lot', km: 0.6, walk: 8 },
    ],
  },
  'old-airport': {
    terminals: [
      { name: 'Old Airport taxi line', type: 'Taxi rank', km: 0.4, walk: 5 },
      { name: 'Sarbet minibus line', type: 'Minibus', km: 0.9, walk: 12 },
    ],
    parking: [
      { name: 'Old Airport Road street parking', type: 'Street parking', km: 0.3, walk: 4 },
      { name: 'Hayat Hospital visitor parking', type: 'Paid public lot', km: 1.8, walk: 0 },
    ],
  },
  cmc: {
    terminals: [
      { name: 'CMC minibus terminus', type: 'Minibus terminus', km: 0.4, walk: 5 },
      { name: 'Megenagna taxi & bus rank', type: 'Bus & taxi', km: 3.2, walk: 0 },
    ],
    parking: [
      { name: 'CMC shopping street parking', type: 'Street parking', km: 0.3, walk: 4 },
      { name: 'Noah Centrum visitor parking', type: 'Paid public lot', km: 0.5, walk: 7 },
    ],
  },
  ayat: {
    terminals: [
      { name: 'Ayat minibus line', type: 'Minibus', km: 0.3, walk: 4 },
      { name: 'Ayat community bus stop', type: 'Bus stop', km: 0.6, walk: 8 },
    ],
    parking: [
      { name: 'Ayat market parking', type: 'Street parking', km: 0.4, walk: 5 },
      { name: 'Ayat community centre parking', type: 'Free public lot', km: 0.8, walk: 10 },
    ],
  },
  summit: {
    terminals: [
      { name: 'Summit minibus line', type: 'Minibus', km: 0.3, walk: 4 },
      { name: 'Megenagna taxi & bus rank', type: 'Bus & taxi', km: 4.4, walk: 0 },
    ],
    parking: [
      { name: 'Summit shops parking', type: 'Paid public lot', km: 0.4, walk: 5 },
      { name: 'Summit Road street parking', type: 'Street parking', km: 0.3, walk: 4 },
    ],
  },
  sarbet: {
    terminals: [
      { name: 'Sarbet minibus & taxi line', type: 'Minibus & taxi', km: 0.15, walk: 2 },
      { name: 'Sarbet LRT feeder bus', type: 'LRT feeder', km: 0.7, walk: 9 },
    ],
    parking: [
      { name: 'Sarbet main-road parking', type: 'Street parking', km: 0.2, walk: 3 },
      { name: 'St. Paul’s Hospital parking', type: 'Paid public lot', km: 1.4, walk: 0 },
    ],
  },
  gerji: {
    terminals: [
      { name: 'Gerji minibus line', type: 'Minibus', km: 0.2, walk: 3 },
      { name: 'Bole Airport shuttle stop', type: 'Airport shuttle', km: 1.6, walk: 0 },
    ],
    parking: [
      { name: 'Gerji shops parking', type: 'Street parking', km: 0.3, walk: 4 },
      { name: 'Gerji Road public parking', type: 'Paid public lot', km: 0.5, walk: 7 },
    ],
  },
  lebu: {
    terminals: [
      { name: 'Lebu minibus line', type: 'Minibus', km: 0.2, walk: 3 },
      { name: 'Lebu Mebrat bus stop', type: 'Bus stop', km: 0.5, walk: 7 },
    ],
    parking: [
      { name: 'Lebu market parking', type: 'Street parking', km: 0.3, walk: 4 },
      { name: 'Lebu Mebrat public parking', type: 'Paid public lot', km: 0.6, walk: 8 },
    ],
  },
}

const peakDelays = {
  Low: '3–6 min',
  Moderate: '10–15 min',
  High: '20–30 min',
}

export const getAreaSurroundings = (neighborhoodId) =>
  areaSurroundings[neighborhoodId] || { terminals: [], parking: [] }

export const getPeakDelay = (traffic) => peakDelays[traffic] || 'varies'

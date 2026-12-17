export const SERVICES_DATA = [
  { // Haircuts
    items: [
      { id: 'mensHaircut', price: 25, duration: 60, altegio_id: 12030459, thumbnail: '/images/services/mens_haircut.jpg' },
      { id: 'longHairHaircut', price: 30, duration: 90, altegio_id: 12030463, thumbnail: '/images/services/long_hair_haircut.jpg' },
      { id: 'haircutAndHairCamouflage', price: 40, duration: 90, altegio_id: 12030462, thumbnail: '/images/services/haircut_and_hair_camouflage.jpg' },
      { id: 'kidsHaircut', price: 25, duration: 60, altegio_id: 12030459, thumbnail: '/images/services/kids_haircut.jpg' }, // kid's haircut have same altegio_id as mens_haircut
    ],
  },
  { // Beard
    items: [
      // { id: 'expressBeardRefresh', price: 10, duration: 30, altegio_id: 12030412, thumbnail: '/images/services/express_beard_refresh.jpg' }, // archived, see messages/_archive.json
      { id: 'royalBeardShaping', price: 20, duration: 60, altegio_id: 12030411, thumbnail: '/images/services/royal_beard_shaping.jpg' },
      { id: 'royalShave', price: 20, duration: 60, altegio_id: 12030413, thumbnail: '/images/services/royal_shave.jpg' },
      { id: 'beardShapingAndCamouflage', price: 30, duration: 90, altegio_id: 12030410, thumbnail: '/images/services/beard_shaping_and_camouflage.jpg' },
    ],
  },
  { // Combos
    items: [
      // { id: 'expressComplex', price: 25, duration: 90,  altegio_id: 12030456, thumbnail: '/images/services/express_complex.jpg' }, // archived, see messages/_archive.json
      { id: 'baldComplex', price: 35, duration: 60,  altegio_id: 12030452, thumbnail: '/images/services/bald_complex.png' },
      { id: 'royalComplex', price: 40, duration: 90,  altegio_id: 12030453, thumbnail: '/images/services/royal_complex.jpg' },
      { id: 'haircutCamouflageAndBeardShaping', price: 50, duration: 120, altegio_id: 12030454, thumbnail: '/images/services/haircut_camouflage_and_beard_shaping.jpg' },
      { id: 'spaComplex', price: 55, duration: 120, altegio_id: 12030457, thumbnail: '/images/services/spa_complex.png' },
    ],
  },
  // { // Add-ons — archived, see messages/_archive.json
  //   items: [
  //     { id: 'facialTherapy', price: 20, duration: 30, altegio_id: 12030507, thumbnail: '/images/services/facial_therapy.png' },
  //     { id: 'patches', price: 5,  duration: 10, altegio_id: 12030506, thumbnail: '/images/services/patches.jpg' },
  //     { id: 'waxing', price: 5,  duration: 10, altegio_id: 12030504, thumbnail: '/images/services/waxing.jpg' },
  //     { id: 'eyebrowShaping', price: 5,  duration: 10, altegio_id: 12030503, thumbnail: '/images/services/eyebrow_shaping.png' },
  //     { id: 'headCamouflage', price: 20, duration: 30, altegio_id: 12030502, thumbnail: '/images/services/head_camouflage.jpg' },
  //     { id: 'faceCare', price: 20, duration: 30, altegio_id: 12030501, thumbnail: '/images/services/face_care.png' },
  //     { id: 'beardCamouflage', price: 20, duration: 30, altegio_id: 12030500, thumbnail: '/images/services/beard_camouflage.jpg' },
  //   ],
  // },
] as const;

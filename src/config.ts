/**
 * معلومات التواصل — أي حقل فارغ ("") لا يظهر في الواجهة.
 */
export const assyriaContact = {
  phone: '', // مثال: '07XXXXXXXXX'
  whatsapp: '', // رقم بصيغة دولية بدون + مثال: '9647XXXXXXXXX'
  instagram: '', // اسم الحساب بدون @ مثال: 'assyria.restaurant'
};

/** Restaurant location: used by the footer map button and Sky Gym's address link. */
const ASSYRIA_COORDS = { lat: 33.2425625, lng: 44.2456875 };
export const assyria = {
  coords: ASSYRIA_COORDS,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${ASSYRIA_COORDS.lat},${ASSYRIA_COORDS.lng}`,
  address: {
    en: 'Al-Burhan Complex, near Baghdad International Airport',
    ar: 'مجمّع البرهان، قرب مطار بغداد الدولي',
  },
};

export const skyGymContact = {
  name: 'Sky Gym',
  phone: '07813027922',
  address: {
    en: 'Al-Burhan Centre, near Baghdad International Airport',
    ar: 'مركز البرهان، قرب مطار بغداد الدولي',
  },
};

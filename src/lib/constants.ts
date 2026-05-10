export const SITE_NAME = 'Akashbari Global Services';
export const SITE_TAGLINE = 'Dream Big. Study Globally. Succeed Everywhere.';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://akashbariags.com';
export const SITE_DESCRIPTION =
  "Bangladesh's trusted study-abroad consultancy. Expert guidance for UK, Canada, Australia, USA and more. 500+ success stories. Free counselling.";

export const WHATSAPP_NUMBER = '8801701294451';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_NUMBER = '+880 1701294451';
export const EMAIL = 'akashbariglobalservices@gmail.com';

export const OFFICE_LOCATIONS = [
  {
    id: 'banani',
    name: 'Banani Head Office',
    address: 'House-43, Road-07, Block-G, Banani, Dhaka-1213',
    phone: '+880 1701294451',
    hours: 'Sun–Thu: 9am–6pm | Fri: 10am–4pm',
    mapUrl: 'https://maps.google.com/?q=Banani+Dhaka+Bangladesh',
    isHeadOffice: true,
  },
  {
    id: 'mirpur',
    name: 'Mirpur Branch',
    address: 'Level-5, HCPL Tower, Road-01, Mirpur-10, Dhaka-1216',
    phone: '+880 1701294451',
    hours: 'Sun–Thu: 9am–6pm',
    mapUrl: 'https://maps.google.com/?q=Mirpur+10+Dhaka+Bangladesh',
    isHeadOffice: false,
  },
  {
    id: 'dhanmondi',
    name: 'Dhanmondi Branch',
    address: 'Sultana Tower, Level 7, 2 Mirpur Road, Kalabagan, Dhaka-1205',
    phone: '+880 1701294451',
    hours: 'Sun–Thu: 9am–6pm',
    mapUrl: 'https://maps.google.com/?q=Dhanmondi+Dhaka+Bangladesh',
    isHeadOffice: false,
  },
  {
    id: 'sylhet',
    name: 'Sylhet Branch',
    address: 'Niloy 15, Raj Mansion, 3rd Floor, Chowhatta, Sylhet',
    phone: '+880 1701294451',
    hours: 'Sun–Thu: 9am–6pm',
    mapUrl: 'https://maps.google.com/?q=Chowhatta+Sylhet+Bangladesh',
    isHeadOffice: false,
  },
];

export const STAT_NUMBERS = [
  { value: 500, suffix: '+', label: 'Success Stories' },
  { value: 40, suffix: '+', label: 'Global Partners' },
  { value: 92, suffix: '%', label: 'UK Visa Success' },
  { value: 12, suffix: '+', label: 'Countries Served' },
];

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/akashbariglobalservices',
  instagram: 'https://instagram.com/akashbariglobalservices',
  linkedin: 'https://linkedin.com/company/akashbari-global-services',
  whatsapp: WHATSAPP_URL,
};

export const NAV_LINKS = [
  { label: 'Countries', href: '/countries' },
  { label: 'Universities', href: '/universities' },
  { label: 'Find My Fit', href: '/finder' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export const COUNTRY_SLUGS = [
  'uk', 'usa', 'canada', 'australia', 'new-zealand',
  'malaysia', 'lithuania', 'hungary', 'italy', 'malta', 'cyprus', 'china',
];

export const REGION_OPTIONS = [
  { value: 'all', label: 'All Regions' },
  { value: 'Europe', label: 'Europe' },
  { value: 'Asia-Pacific', label: 'Asia-Pacific' },
  { value: 'North America', label: 'North America' },
  { value: 'Oceania', label: 'Oceania' },
  { value: 'Asia', label: 'Asia' },
];

export const SISTER_CONCERNS = [
  { name: 'Akashbari Holidays', description: 'Travel & Tourism', icon: '✈️' },
  { name: 'Rupkotha Tour', description: 'Tour Operations', icon: '🗺️' },
  { name: 'Rupkotha Eduworld', description: 'Education Services', icon: '📚' },
  { name: 'Pan Pacific', description: 'Business Consultancy', icon: '🌏' },
  { name: 'Cholo Jai', description: 'Travel Agency', icon: '🧳' },
  { name: 'Akashbari Global Services', description: 'Study Abroad (You are here)', icon: '🎓', isCurrent: true },
];

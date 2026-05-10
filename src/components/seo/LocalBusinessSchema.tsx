export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Akashbari Global Services',
    alternateName: 'AGS',
    description: "Bangladesh's trusted study-abroad consultancy. Expert guidance for UK, Canada, Australia, USA and more.",
    url: 'https://akashbariags.com',
    telephone: '+8801701294451',
    email: 'akashbariglobalservices@gmail.com',
    foundingDate: '2022',
    areaServed: 'Bangladesh',
    serviceType: 'Study Abroad Consultancy',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'House-43, Road-07, Block-G, Banani',
        addressLocality: 'Dhaka',
        postalCode: '1213',
        addressCountry: 'BD',
        name: 'Banani Head Office',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'Level-5, HCPL Tower, Road-01, Mirpur-10',
        addressLocality: 'Dhaka',
        postalCode: '1216',
        addressCountry: 'BD',
        name: 'Mirpur Branch',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'Sultana Tower, Level 7, 2 Mirpur Road, Kalabagan',
        addressLocality: 'Dhaka',
        postalCode: '1205',
        addressCountry: 'BD',
        name: 'Dhanmondi Branch',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'Niloy 15, Raj Mansion, 3rd Floor, Chowhatta',
        addressLocality: 'Sylhet',
        addressCountry: 'BD',
        name: 'Sylhet Branch',
      },
    ],
    sameAs: [
      'https://facebook.com/akashbariglobalservices',
      'https://instagram.com/akashbariglobalservices',
    ],
    hasMap: 'https://maps.google.com/?q=Banani+Dhaka+Bangladesh',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

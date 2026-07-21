import React from 'react';
import { BRANCHES, RESTAURANT_BRAND } from '@/lib/data/restaurant-data';

export const JsonLd: React.FC = () => {
  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      '@id': 'https://yemenirestaurant.nl/locations/scheveningen',
      'name': `${RESTAURANT_BRAND.name} - Scheveningen Den Haag`,
      'image': 'https://yemenirestaurant.nl/images/scheveningen_interior.jpg',
      'telephone': BRANCHES.scheveningen.phone,
      'email': BRANCHES.scheveningen.email,
      'url': 'https://yemenirestaurant.nl/locations/scheveningen',
      'servesCuisine': ['Yemeni', 'Middle Eastern', 'Halal', 'Mandi'],
      'priceRange': '€€',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': BRANCHES.scheveningen.address,
        'addressLocality': 'Den Haag',
        'postalCode': BRANCHES.scheveningen.postalCode,
        'addressCountry': 'NL'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': BRANCHES.scheveningen.coordinates.lat,
        'longitude': BRANCHES.scheveningen.coordinates.lng
      },
      'openingHoursSpecification': [
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
          'opens': '13:00',
          'closes': '22:00'
        },
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Friday', 'Saturday', 'Sunday'],
          'opens': '13:00',
          'closes': '23:00'
        }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      '@id': 'https://yemenirestaurant.nl/locations/rotterdam',
      'name': `${RESTAURANT_BRAND.name} - Rotterdam Waterfront`,
      'image': 'https://yemenirestaurant.nl/images/scheveningen_interior.jpg',
      'telephone': BRANCHES.rotterdam.phone,
      'email': BRANCHES.rotterdam.email,
      'url': 'https://yemenirestaurant.nl/locations/rotterdam',
      'servesCuisine': ['Yemeni', 'Middle Eastern', 'Halal', 'Mandi'],
      'priceRange': '€€',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': BRANCHES.rotterdam.address,
        'addressLocality': 'Rotterdam',
        'postalCode': BRANCHES.rotterdam.postalCode,
        'addressCountry': 'NL'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': BRANCHES.rotterdam.coordinates.lat,
        'longitude': BRANCHES.rotterdam.coordinates.lng
      },
      'openingHoursSpecification': [
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
          'opens': '13:00',
          'closes': '22:00'
        },
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Friday', 'Saturday', 'Sunday'],
          'opens': '13:00',
          'closes': '23:00'
        }
      ]
    }
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
    />
  );
};

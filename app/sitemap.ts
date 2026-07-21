import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://yemenirestaurant.nl';

  const routes = [
    '',
    '/menu',
    '/locations',
    '/locations/scheveningen',
    '/locations/rotterdam',
    '/our-story',
    '/contact',
    '/reserve',
    '/privacy',
    '/cookies'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : route.startsWith('/locations') || route === '/menu' ? 0.9 : 0.7,
  }));
}

import { MetadataRoute } from 'next';
import { getAllPostSlugs } from '@/lib/get-blog-posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tomashrstka.dev';

  // Get all blog post slugs
  const blogSlugs = getAllPostSlugs();

  // Create sitemap entries for blog posts
  const blogPosts = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogPosts,
  ];
}

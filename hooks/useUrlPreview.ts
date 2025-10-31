import { useState } from 'react';

interface UrlPreview {
  title?: string;
  description?: string;
  image?: string;
  favicon?: string;
  url: string;
}

export function useUrlPreview() {
  const [preview, setPreview] = useState<UrlPreview | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPreview = async (url: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://jsonlink.io/api/extract?url=${encodeURIComponent(url)}`);

      if (!response.ok) {
        throw new Error('Failed to fetch preview');
      }

      const data = await response.json();

      const domain = new URL(url).hostname;
      const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

      setPreview({
        title: data.title || data.domain || domain,
        description: data.description || '',
        image: data.images?.[0] || data.image || '',
        favicon: faviconUrl,
        url: url,
      });
    } catch (err) {
      console.error('Preview fetch error:', err);

      const domain = new URL(url).hostname;
      setPreview({
        title: domain,
        description: 'Preview not available',
        favicon: `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
        url: url,
      });
    } finally {
      setLoading(false);
    }
  };

  return { preview, loading, error, fetchPreview };
}

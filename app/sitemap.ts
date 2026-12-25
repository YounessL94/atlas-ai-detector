import type { MetadataRoute } from 'next';
import { allRoutes, absUrl, hreflang } from '@/lib/seo';

const LAST_MODIFIED = new Date('2026-10-18');

export default function sitemap(): MetadataRoute.Sitemap {
  const existing: MetadataRoute.Sitemap = allRoutes().map((route) => {
    const { en, fr } = hreflang(route);
    const isLegal = route.toolType === 'privacy' || route.toolType === 'terms';
    return {
      url: absUrl(route.slug),
      lastModified: LAST_MODIFIED,
      changeFrequency: isLegal ? 'yearly' : 'weekly',
      priority: route.slug === '' ? 1 : isLegal ? 0.2 : route.toolType === 'video' || route.toolType === 'deepfake' ? 0.5 : 0.8,
      alternates: { languages: { en, fr } }
    };
  });
  const guides = [
    "/guides/field-guides.html",
    "/guides/import-sd-card-iphone-originals.html",
    "/guides/fastfoto-ff-680w-handwriting.html",
    "/guides/t7-shield-2tb-photo-backup.html",
    "/guides/128gb-sdxc-raw-jpeg-capacity.html",
    "/guides/phone-tripod-reference-video.html",
    "/guides/document-voice-interview.html",
    "/guides/usb-webcam-reference-clips.html",
    "/guides/fact-check-viral-video.html",
    "/guides/verify-ai-citations.html",
    "/guides/document-photo-edits.html"
];
  return [...existing, ...guides.map(path => ({ url: new URL(path, absUrl("")).href }))];
}

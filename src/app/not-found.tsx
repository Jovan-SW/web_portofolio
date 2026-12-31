import NotFoundContent from '@/components/layout/NotFoundContent';
import { SEO_CONFIG } from '@/data/seo-keywords';

export const metadata = {
  title: `404 — Halaman Tidak Ditemukan | ${SEO_CONFIG.name}`,
  description: 'Halaman yang Anda tuju tidak ditemukan atau telah dipindahkan.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <NotFoundContent />;
}

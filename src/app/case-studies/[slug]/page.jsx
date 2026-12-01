import { defaultOgImage } from '@/lib/og-image';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudyBySlug } from '@/lib/caseStudies';
import CaseStudyDetailTemplate from './CaseStudyDetailTemplate';

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return { title: 'Case Study Not Found | Alpath' };
  }

  const image = slug === 'greater-seattle-window-cleaning-lead-generation'
    ? { url: '/photos/portfolio/lennon-wc/window-cleaning-og.png', width: 1200, height: 630, alt: 'Window cleaning case study by Alpath Engineering' }
    : defaultOgImage;

  return {
    openGraph: { title: `${study.title} | Case Study | Alpath`, description: study.summary, url: `/case-studies/${study.slug}`, images: [image] },
    twitter: { card: 'summary_large_image', title: `${study.title} | Case Study | Alpath`, description: study.summary, images: [image.url] },
    title: `${study.title} | Case Study | Alpath`,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return <CaseStudyDetailTemplate study={study} />;
}

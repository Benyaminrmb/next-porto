import type { Metadata } from 'next'
import { getData } from '@/lib/data'
import { ExperienceEditorial } from '@/components/sections/editorial'

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  const data = await getData(locale)
  return {
    title: locale === 'fa' ? `رزومه | ${data.name}` : `Résumé | ${data.name}`,
    description: locale === 'fa'
      ? 'تجربه کاری، تحصیلات و مهارت‌های بنیامین بوالحسنی.'
      : 'Work experience, education, and selected technical skills.',
    alternates: {canonical: `/${locale}/resume`, languages: {en: '/en/resume', fa: '/fa/resume'}},
    openGraph: {
      title: locale === 'fa' ? `رزومه | ${data.name}` : `Résumé | ${data.name}`,
      description: data.description,
      locale: locale === 'fa' ? 'fa_IR' : 'en_US',
    },
  }
}

export default async function ResumePage({ params }: PageProps) {
  const { locale } = await params
  const data = await getData(locale)

  return (
    <main>
      <ExperienceEditorial data={data} locale={locale} resume/>
    </main>
  )
}

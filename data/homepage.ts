// Контент главной страницы. Вынесен в отдельный файл,
// чтобы админка (позже) могла редактировать его через Sheet + GET action.

export interface EbookStats {
  countries: number;
  saved_usd: number;
  downloads: number;
  url: string;
  image: string;
}

export interface DonateBlock {
  title: string;
  text: string;
  url: string;
}

export const HOMEPAGE = {
  donate: {
    title: 'Support the mission',
    text:
      'Your contribution sustains open-access learning, scholarships and the free psychotherapy e-book library that has reached readers in 200 countries.',
    url: 'https://theipi.org/about-ipi/donate-to-ipi/#!form/EbookDonation',
  } as DonateBlock,

  ebooks: {
    countries: 200,
    saved_usd: 135053441.48,
    downloads: 2303753,
    url: 'https://www.freepsychotherapybooks.org/',
    image: '/images/free-ebooks-library.avif',
  } as EbookStats,

  hero_image: '/images/vienna-university.webp',
};

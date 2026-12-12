export const sectionRoutes = {
  '/': 'top',
  '/about': 'about',
  '/contact': 'contact',
  '/experience': 'experience',
  '/faq': 'faq',
  '/process': 'process',
  '/projects': 'projects',
  '/tech-stack': 'tech-stack',
} as const;

export function getSectionId(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  return Object.hasOwn(sectionRoutes, path) ? sectionRoutes[path as keyof typeof sectionRoutes] : undefined;
}

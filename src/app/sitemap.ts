export const dynamic = "force-static";
export const revalidate = false;

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://thilina-weerasinghe.vercel.app";
  const buildDate = new Date().toISOString();

  const staticUrls = [
    { url: baseUrl, lastModified: buildDate },
    { url: `${baseUrl}/about`, lastModified: buildDate },
    { url: `${baseUrl}/skills`, lastModified: buildDate },
    { url: `${baseUrl}/education`, lastModified: buildDate },
    { url: `${baseUrl}/experience`, lastModified: buildDate },
    { url: `${baseUrl}/projects`, lastModified: buildDate },
    { url: `${baseUrl}/achievements`, lastModified: buildDate },
    { url: `${baseUrl}/contact`, lastModified: buildDate },
  ];

  return staticUrls;
}

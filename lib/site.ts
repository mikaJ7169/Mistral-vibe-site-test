const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://robostral.example/";

export const siteUrl = configuredUrl.endsWith("/") ? configuredUrl : `${configuredUrl}/`;

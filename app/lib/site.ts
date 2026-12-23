const configuredSiteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://faddey.in",
);

if (["faddey.in", "www.faddey.in"].includes(configuredSiteUrl.hostname)) {
  configuredSiteUrl.hostname = "faddey.in";
  configuredSiteUrl.protocol = "https:";
  configuredSiteUrl.port = "";
}

export const siteUrl = configuredSiteUrl.origin;

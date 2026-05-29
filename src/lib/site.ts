export const siteConfig = {
  name: "Little Twin Adventures",
  domain: "littletwinadventures.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://littletwinadventures.com",
  email: "hello@littletwinadventures.com",
  socials: {
    youtube: "https://www.youtube.com/@littletwinadventures",
    tiktok: "https://www.tiktok.com/@littletwinadventures",
    instagram: "https://www.instagram.com/littletwinadventures/",
    facebook: "https://www.facebook.com/profile.php?id=61590692750719"
  }
} as const;

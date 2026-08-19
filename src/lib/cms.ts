import { useQuery } from "@tanstack/react-query";
import { sanityFetch, isSanityConfigured } from "./sanity";

// ─── Types ────────────────────────────────────────────────────────────────
export type CmsFAQ = { _id?: string; question: string; answer: string };
export type CmsHero = {
  badge?: string;
  headline?: string;
  headlineAccent?: string;
  subhead?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
};
export type CmsService = {
  _id?: string;
  title: string;
  description?: string;
  priceLabel?: string;
  features?: string[];
  featured?: boolean;
};
export type CmsTeamMember = {
  _id?: string;
  name: string;
  role?: string;
  bio?: string;
  credentials?: string[];
  photo?: unknown;
};
export type CmsContactInfo = {
  phone?: string;
  email?: string;
  address?: string;
  hours?: { day: string; hours: string }[];
  bookingUrl?: string;
};

// ─── Hooks ────────────────────────────────────────────────────────────────
const staleTime = 5 * 60 * 1000;

export function useCmsHero() {
  return useQuery({
    queryKey: ["cms", "hero"],
    queryFn: () =>
      sanityFetch<CmsHero>(
        `*[_type == "siteSettings"][0]{
          "badge": hero.badge,
          "headline": hero.headline,
          "headlineAccent": hero.headlineAccent,
          "subhead": hero.subhead,
          "primaryCtaLabel": hero.primaryCtaLabel,
          "secondaryCtaLabel": hero.secondaryCtaLabel
        }`,
      ),
    enabled: isSanityConfigured,
    staleTime,
  });
}

export function useCmsFaqs() {
  return useQuery({
    queryKey: ["cms", "faqs"],
    queryFn: () =>
      sanityFetch<CmsFAQ[]>(
        `*[_type == "faq"] | order(order asc, _createdAt asc){ _id, question, answer }`,
      ),
    enabled: isSanityConfigured,
    staleTime,
  });
}

export function useCmsServices() {
  return useQuery({
    queryKey: ["cms", "services"],
    queryFn: () =>
      sanityFetch<CmsService[]>(
        `*[_type == "service"] | order(order asc, _createdAt asc){
          _id, title, description, priceLabel, features, featured
        }`,
      ),
    enabled: isSanityConfigured,
    staleTime,
  });
}

export function useCmsTeam() {
  return useQuery({
    queryKey: ["cms", "team"],
    queryFn: () =>
      sanityFetch<CmsTeamMember[]>(
        `*[_type == "teamMember"] | order(order asc){
          _id, name, role, bio, credentials, photo
        }`,
      ),
    enabled: isSanityConfigured,
    staleTime,
  });
}

export function useCmsContact() {
  return useQuery({
    queryKey: ["cms", "contact"],
    queryFn: () =>
      sanityFetch<CmsContactInfo>(
        `*[_type == "siteSettings"][0]{
          "phone": contact.phone,
          "email": contact.email,
          "address": contact.address,
          "hours": contact.hours,
          "bookingUrl": contact.bookingUrl
        }`,
      ),
    enabled: isSanityConfigured,
    staleTime,
  });
}
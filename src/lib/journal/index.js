// The RAYVE Journal: long-form guides that answer what people search for before buying sunglasses.
// Posts live in posts-a.js / posts-b.js (written to BRIEF.md); this file is the one place the site reads them from.
import { POSTS_A } from "./posts-a";
import { POSTS_B } from "./posts-b";

export const POSTS = [...POSTS_A, ...POSTS_B];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug) ?? null;

// Paths a post may link to (anything else is shown as plain text, so a typo never ships a broken link)
const STATIC_LINKS = ["/shop", "/product/fiero", "/product/bravo", "/product/nobel", "/about", "/shipping-policy", "/refund-policy", "/contact", "/journal"];
export const isKnownLink = (href) => STATIC_LINKS.includes(href) || POSTS.some((p) => `/journal/${p.slug}` === href);

// Plain text of a post, for word counts and reading time
export const postText = (post) =>
  post.body.map((b) => [b.text, ...(b.items ?? []), ...(b.head ?? []), ...(b.rows ?? []).flat()].filter(Boolean).join(" ")).join(" ");

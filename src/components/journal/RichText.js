import Link from "next/link";
import { isKnownLink } from "@/lib/journal";

// Journal text with [markdown links](/path): known site paths become links, anything else stays plain text
export default function RichText({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(
      isKnownLink(href) ? (
        <Link key={m.index} href={href} className="text-olive-800 underline decoration-olive-800/30 underline-offset-4 transition-colors hover:decoration-olive-800">
          {label}
        </Link>
      ) : (
        label
      ),
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

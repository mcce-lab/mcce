import { memo } from "react";
import { serializeJsonLd } from "@/lib/seo/serialize-json-ld";

interface JsonLdProps {
  data: object;
}

function JsonLdScript({ data }: JsonLdProps) {
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: serializeJsonLd escapes every character that could close the script tag
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
      type="application/ld+json"
    />
  );
}

/** Memoised because a whole catalog can be slow to serialise. */
export const JsonLd = memo(JsonLdScript);

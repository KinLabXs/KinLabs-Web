import { defaultLocale } from "@/i18n/config";
import { basePath } from "@/image-loader";

// Static export has no proxy: pick the visitor's language in the browser, Spanish by default.
const script = `location.replace(${JSON.stringify(basePath)} + (/^en\\b/i.test(navigator.language) ? "/en/" : "/${defaultLocale}/"))`;

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${basePath}/${defaultLocale}/`} />
      </noscript>
    </>
  );
}

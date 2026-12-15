import Script from "next/script";

// Google Tag Manager, loaded once the page has finished loading (lazyOnload) so its ~180 KB doesn't compete with the
// page on slow phones. Page views in GA4 still count on every page: the container loads on the first one, and GA4's
// enhanced measurement picks up the later in-app page changes from the browser history.
export default function TagManager({ gtmId }) {
  return (
    <Script id="gtm" strategy="lazyOnload">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
    </Script>
  );
}

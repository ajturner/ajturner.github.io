/* Google Analytics for every site served from www.highearthorbit.com.
   One file, one ID: the blog and every project page under this domain load this script,
   so changing the ID here changes it everywhere. It does nothing on other hosts
   (local builds, staging copies), so test visits are not counted.
   Property: highearthorbit.com (331466528). */
(function () {
  var ID = 'G-YJ6YKK2B43';
  if (!/(^|\.)highearthorbit\.com$/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  // Send the page address without its query string: some apps put names or settings
  // in the query (for example ?pilot=Handle), and those should not leave the device.
  gtag('config', ID, { page_location: location.origin + location.pathname });
})();

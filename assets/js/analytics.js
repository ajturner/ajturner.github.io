/* Google Analytics for every site served from www.highearthorbit.com.
   One file, one ID: the blog and every project page under this domain load this script,
   so changing the ID here changes it everywhere. It does nothing on other hosts
   (local builds, staging copies), so test visits are not counted.
   Property: highearthorbit.com (331466528).

   Each page view also carries a GA4 content group that names the project, so reports
   can be split by project (Reports > Engagement > Pages and screens > Content group,
   or the contentGroup dimension in the Data API):
   - A page can name its group on the script tag: data-content-group="blog".
   - Otherwise a blog path (/, /articles/, /projects/, /talks/, ...) is "blog".
   - Otherwise the group is the first folder of the path, which is the repository name
     for a project site: /garden/... is "garden", /plan-stuff-a-thon/... is
     "plan-stuff-a-thon". */
(function () {
  var ID = 'G-YJ6YKK2B43';
  var BLOG = ['', 'articles', 'projects', 'talks', 'photos', 'about', 'timeline', 'feed', 'feed.xml', '404.html'];
  if (!/(^|\.)highearthorbit\.com$/.test(location.hostname)) return;

  var tag = document.currentScript;
  var group = tag && tag.getAttribute('data-content-group');
  if (!group) {
    var first = location.pathname.split('/')[1] || '';
    group = BLOG.indexOf(first) >= 0 || /^\d{4}$/.test(first) ? 'blog' : decodeURIComponent(first);
  }

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID, { content_group: group });
})();

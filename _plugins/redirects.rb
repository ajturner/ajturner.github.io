require "cgi"
require "uri"


# Redirect pages for old URLs. GitHub Pages cannot send HTTP redirects, so each old URL
# gets a page with a canonical link and an immediate meta refresh to the new one.
#
# Two sources:
# 1. _data/redirects.yml, written by hand. Fails the build if a target page does not exist.
# 2. The `legacy_url` of each built article. Early WordPress served posts at the site root
#    (/289/, /writing-microformats/) before it moved them under /articles/. Old links and
#    search results still use those addresses, so each one that the site does not already
#    build gets a redirect to the article. Hidden articles are not built, so they get none.

module HEO
  class Redirects < Jekyll::Generator
    safe true
    priority :lowest

    def generate(site)
      base = site.config["baseurl"].to_s.chomp("/")
      urls = (site.pages + site.documents).map(&:url)

      Array(site.data["redirects"]).each do |rule|
        from, to = rule["from"].to_s, rule["to"].to_s
        raise "redirects.yml: #{from} must start and end with /" unless from.start_with?("/") && from.end_with?("/")
        raise "redirects.yml: #{from} points at #{to}, which this site does not build" unless urls.include?(to)
        site.pages << redirect_page(site, base, from, to)
        urls << from
      end

      site.posts.docs.each do |doc|
        from = HEO.legacy_path(doc.data["legacy_url"])
        next if from.nil? || urls.include?(from)
        site.pages << redirect_page(site, base, from, doc.url)
        urls << from
      end
    end

    private

    def redirect_page(site, base, from, to)
      page = Jekyll::PageWithoutAFile.new(site, site.source, from.delete_prefix("/").chomp("/"), "index.html")
      page.data["layout"] = nil
      page.data["sitemap"] = false
      title = CGI.escapeHTML(site.config["title"].to_s)
      # Root-relative hrefs get the base path from HEO.prefix_baseurl; the refresh
      # URL is in a content attribute, which that does not touch, so add it here.
      page.content = <<~HTML
        <!doctype html>
        <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>Moved · #{title}</title>
          <meta name="robots" content="noindex">
          <link rel="canonical" href="#{site.config["url"]}#{to}">
          <meta http-equiv="refresh" content="0; url=#{base}#{to}">
        </head>
        <body><p>This page moved to <a href="#{to}">#{site.config["url"]}#{to}</a>.</p></body>
        </html>
      HTML
      page
    end
  end

  # The path of a legacy WordPress URL on this site, as a directory path ("/289/"),
  # or nil when it is not on highearthorbit.com, is the home page, or has a query.
  # tests/test_heo.py::legacy_path mirrors this for the tests.
  def self.legacy_path(url)
    return nil if url.to_s.empty?
    uri = URI.parse(url.to_s)
    return nil unless uri.host.nil? || uri.host.sub(/\Awww\./, "") == "highearthorbit.com"
    return nil if uri.query || uri.path.to_s.empty?
    # Percent-decode the path only (no "+" to space), as Jekyll keeps its URLs unescaped.
    path = uri.path.gsub(/%[0-9A-Fa-f]{2}/) { |m| m[1..].hex.chr }.force_encoding("UTF-8")
    return nil unless path.valid_encoding?
    path += "/" unless path.end_with?("/")
    path == "/" ? nil : path
  rescue URI::InvalidURIError, ArgumentError
    nil
  end
end

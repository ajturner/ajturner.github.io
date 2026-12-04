# Marks short notes and link posts so the Writing page can hide them by default.
#
# A post is "brief" when any of these is true:
#   - its front matter says `brief: true`
#   - it has a category listed in heo.brief.categories (Bookmarks: link posts)
#   - its prose, not counting code, is shorter than heo.brief.words words
# `brief: false` in front matter always wins, for a short post worth listing.
#
# Brief posts keep their pages, URLs, category pages and feeds. Only the Writing
# list hides them until the reader asks for them. Also builds
# site.data["writing_categories"] for the category filter on that page.
#
# Runs after HEO::Visibility, so hidden posts are already dropped (or drafts).

module HEO
  class Brief < Jekyll::Generator
    safe true
    priority :normal

    CODE = %r{<pre\b.*?</pre>|<code\b.*?</code>|```.*?```|`[^`\n]*`}m

    def generate(site)
      config = site.config.dig("heo", "brief") || {}
      limit = (config["words"] || 80).to_i
      categories = Array(config["categories"]).map { |c| Jekyll::Utils.slugify(c.to_s) }

      site.posts.docs.each do |post|
        post.data["brief"] = HEO.brief?(post.data, post.content.to_s, limit, categories)
        post.data["category_slugs"] = Array(post.data["categories"]).map { |c| Jekyll::Utils.slugify(c.to_s) }.reject(&:empty?).uniq
      end
      site.data["writing_categories"] = category_list(site.posts.docs)
    end

    private

    # One entry per category slug, named with its most used spelling, most used first.
    # `count` counts every post; `full` counts posts that are not brief.
    def category_list(posts)
      terms = {}
      posts.each do |post|
        Array(post.data["categories"]).map(&:to_s).uniq.each do |name|
          slug = Jekyll::Utils.slugify(name)
          next if slug.empty?
          term = (terms[slug] ||= { "slug" => slug, "names" => Hash.new(0), "count" => 0, "full" => 0, "posts" => [] })
          next if term["posts"].include?(post)
          term["posts"] << post
          term["names"][name] += 1
          term["count"] += 1
          term["full"] += 1 unless post.data["brief"]
        end
      end
      terms.values.map do |t|
        { "slug" => t["slug"], "name" => t["names"].max_by { |n, c| [c, n] }.first, "count" => t["count"], "full" => t["full"] }
      end.sort_by { |t| [-t["full"], -t["count"], t["name"].downcase] }
    end
  end

  def self.brief?(data, body, limit, brief_categories)
    return data["brief"] if data["brief"] == true || data["brief"] == false
    slugs = Array(data["categories"]).map { |c| Jekyll::Utils.slugify(c.to_s) }
    return true if (slugs & brief_categories).any?
    words(body) < limit
  end

  def self.words(body)
    body.gsub(Brief::CODE, " ").gsub(/<[^>]+>/, " ").split.size
  end

end

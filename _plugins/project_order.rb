# Ordering for the Projects page and the homepage project cards.
#
# Each project gets:
#   last_active  the later of its `year` and the year of synced.pushed_at
#   current      true when `status` is active or maintained and last_active is this
#                year or last year. Current projects lead the Projects page.
#   order_rank   position when featured projects come first, then newest first by
#                last_active, then by title. Layouts sort by it ascending.
#
# Runs after HEO::Visibility, so only built projects are considered.

module HEO
  class ProjectOrder < Jekyll::Generator
    priority :high

    LIVE = %w[active maintained].freeze

    def generate(site)
      collection = site.collections["projects"]
      return unless collection

      this_year = site.time.year
      collection.docs.each do |doc|
        data = doc.data
        years = [data["year"].to_i]
        pushed = data.dig("synced", "pushed_at").to_s
        years << pushed[0, 4].to_i if pushed.match?(/\A\d{4}/)
        last = years.max
        data["last_active"] = last.positive? ? last : nil
        data["current"] = LIVE.include?(data["status"].to_s) && last >= this_year - 1
      end
      ranked = collection.docs.sort_by do |doc|
        d = doc.data
        [d["featured"] == true ? 0 : 1, -(d["last_active"] || 0), d["title"].to_s.downcase]
      end
      ranked.each_with_index { |doc, i| doc.data["order_rank"] = i }
    end
  end
end

# Checks HEO.brief? from _plugins/brief.rb, which decides which posts the Writing
# page hides as short notes and links. Run: ruby tests/brief_test.rb. Needs no Jekyll
# or bundle: Jekyll::Utils.slugify is stubbed with the same default rule.
require "minitest/autorun"
require "yaml"
require "date"

unless defined?(Jekyll)
  module Jekyll
    class Generator
      def self.priority(*); end
      def self.safe(*); end
    end

    module Hooks
      def self.register(*); end
    end

    module Utils
      def self.slugify(s)
        s.to_s.downcase.gsub(/[^\p{M}\p{L}\p{Nd}]+/u, "-").gsub(/^-+|-+$/, "")
      end
    end
  end
end

require_relative "../_plugins/brief"

class BriefTest < Minitest::Test
  ROOT = File.expand_path("..", __dir__)
  CONFIG = YAML.safe_load(File.read(File.join(ROOT, "_config.yml"))).dig("heo", "brief")
  LIMIT = CONFIG["words"]
  CATS = CONFIG["categories"].map { |c| Jekyll::Utils.slugify(c) }

  def post(name)
    text = File.read(File.join(ROOT, "content/_posts", name), encoding: "UTF-8")
    _, fm, body = text.split(/^---\s*$/, 3)
    [YAML.safe_load(fm, permitted_classes: [Date, Time]), body]
  end

  def brief?(name)
    data, body = post(name)
    HEO.brief?(data, body, LIMIT, CATS)
  end

  def test_link_only_post_is_brief
    assert brief?("2004-12-01-gifts.html"), "a one-link gift guide post"
  end

  def test_code_snippet_note_is_brief
    assert brief?("2004-11-23-firefox-extension-getting-website-meta.html"), "code does not count as prose"
  end

  def test_bookmarks_category_is_brief
    data = { "categories" => ["Bookmarks"] }
    assert HEO.brief?(data, "word " * 500, LIMIT, CATS)
  end

  def test_full_post_is_listed
    refute brief?("2005-10-31-firefox-as-a-web-development-environment.html")
  end

  def test_front_matter_overrides
    assert HEO.brief?({ "brief" => true }, "word " * 500, LIMIT, CATS)
    refute HEO.brief?({ "brief" => false, "categories" => ["Bookmarks"] }, "", LIMIT, CATS)
  end

  def test_word_count_ignores_markup_and_code
    assert_equal 3, HEO.words("<p>one <a href='x'>two</a></p><pre>a b c d</pre> <code>e f</code> three")
  end
end

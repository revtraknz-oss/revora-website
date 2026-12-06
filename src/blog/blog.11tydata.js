// Defaults for every blog post. Posts marked "draft" are not published.
module.exports = {
  layout: "layouts/post.njk",
  eleventyComputed: {
    permalink: (data) => (data.draft ? false : `/blog/${data.page.fileSlug}/`)
  }
};

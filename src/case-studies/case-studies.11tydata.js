// Defaults for every case study. Items marked "draft" are not published.
module.exports = {
  layout: "layouts/case.njk",
  eleventyComputed: {
    permalink: (data) => (data.draft ? false : `/case-studies/${data.page.fileSlug}/`)
  }
};

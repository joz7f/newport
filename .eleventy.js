module.exports = function (eleventyConfig) {

  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("favicon.ico");
  eleventyConfig.addPassthroughCopy("components");
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("tokens.css");
  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("about.css");
  eleventyConfig.addPassthroughCopy("script.js");
  eleventyConfig.addPassthroughCopy("js");
  // Live prototype embedded in the Pulse case study
  eleventyConfig.addPassthroughCopy("pulse-dashboard/index.html");
  eleventyConfig.addPassthroughCopy("pulse-dashboard/src");
  eleventyConfig.addPassthroughCopy("pulse-dashboard/tokens");
  // Re-copy the prototype while `npm start` is running
  eleventyConfig.addWatchTarget("pulse-dashboard/index.html");
  eleventyConfig.addWatchTarget("pulse-dashboard/src");

 eleventyConfig.addFilter("readableDate", function (value) {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }).format(new Date(value));
  });



  
  return {
    dir: {
      input: ".",
      output: "_site"
    }
  };
};

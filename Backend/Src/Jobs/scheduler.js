const cron = require("node-cron");

const instagramJob = require("./instagramJob");
const facebookJob = require("./facebookJob");
const twitterJob = require("./twitterJob");

const scheduledPosts = []; // temporary storage (DB later)

const runScheduler = () => {
  cron.schedule("* * * * *", async () => {
    console.log("Checking scheduled posts...");

    const now = new Date();

    scheduledPosts.forEach(async (post) => {
      if (!post.published && new Date(post.scheduleTime) <= now) {
        console.log(`Publishing post to ${post.platform}`);

        switch (post.platform) {
          case "instagram":
            await instagramJob(post);
            break;
          case "facebook":
            await facebookJob(post);
            break;
          case "twitter":
            await twitterJob(post);
            break;
        }

        post.published = true;
      }
    });
  });
};

module.exports = { runScheduler, scheduledPosts };

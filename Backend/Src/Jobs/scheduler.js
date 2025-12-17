const cron = require("node-cron");

const instagramJob = require("./instagramJob");
const facebookJob = require("./facebookJob");
const twitterJob = require("./twitterJob");

const { posts } = require("../Controllers/postcontroller");

const MAX_RETRIES = 3;

const runScheduler = () => {
  cron.schedule("* * * * *", async () => {
    console.log("⏱ Checking scheduled posts...");

    const now = new Date();

    for (const post of posts) {
      if (post.status !== "scheduled" || post.scheduledTime > now) {
        continue;
      }

      try {
        post.status = "posting";

        console.log(`📤 Posting to ${post.platform}: "${post.caption}"`);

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
          default:
            throw new Error("Unsupported platform");
        }

        post.status = "posted";
        post.error = null;

        console.log(`✅ Post ${post.id} published`);
      } catch (error) {
        post.retries += 1;
        post.error = error.message;

        if (post.retries >= MAX_RETRIES) {
          post.status = "failed";
          console.log(`❌ Post ${post.id} failed permanently`);
        } else {
          post.status = "scheduled";
          console.log(`🔁 Retry ${post.retries} for post ${post.id}`);
        }
      }
    }
  });
};

module.exports = { runScheduler };

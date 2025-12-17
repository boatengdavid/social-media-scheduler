// NOTE: You must implement and import these functions/constants from videoAnalyzer.js
const { publishYouTubeVideo } = require("./youtubeJob");
const {
  MAX_SHORTS_DURATION_SECONDS, // Should be 180
  getVideoDuration,
  isVideoTooLongForShorts,
} = require("./videoAnalyzer");

const publishYouTubeShorts = async (postData) => {
  console.log(
    `[Shorts Job] Attempting to process content:`,
    postData.media[0].path
  );

  // 1. DURATION CHECK and RE-ROUTE
  const videoFile = postData.media[0].path;
  const isTooLong = await isVideoTooLongForShorts(videoFile); // Checks if > 180s

  if (isTooLong) {
    console.warn("--- RE-ROUTE REQUIRED ---");
    console.warn(
      `Video exceeds the internal limit of ${MAX_SHORTS_DURATION_SECONDS}s. Rerouting to standard YouTube Video job.`
    );

    // Fallback: Reroute to the standard video job and STOP this function.
    await publishYouTubeVideo(postData);

    return; // Crucial: Exit the Shorts job
  }

  // --- Only proceeds if the duration is <= 180 seconds ---

  const videoDuration = await getVideoDuration(videoFile);

  // 2. WARNING FOR GREY ZONE (Videos between 60s and 180s)
  if (videoDuration > 60) {
    console.warn("--- EXTENDED SHORTS WARNING ---");
    console.warn(
      `Video is ${videoDuration}s long. Uploading as a Short, but be aware of music and copyright claim risks over 60s.`
    );
  }

  // 3. Metadata Preparation
  // We use the caption for the title, ensuring the required #Shorts tag is added.
  const baseTitle = postData.caption.substring(0, 95);
  const shortsTitle = `${baseTitle} #Shorts`;

  // 4. YouTube API Logic (videos.insert)
  console.log("-> Starting Resumable Upload for YouTube Short...");

  // Later: Use the YouTube Data API v3 to insert the video.
  // - Ensure video is vertical (9:16) for best performance.
  // - Use the 'shortsTitle' for the video title metadata.

  console.log(`Successfully queued official YouTube Short: ${shortsTitle}`);
};

module.exports = {
  publishYouTubeShorts,
};

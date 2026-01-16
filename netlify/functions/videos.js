const fs = require("fs");
const path = require("path");

exports.handler = async () => {
  try {
    const dirPath = path.join(process.cwd(), "public/videos");
    const files = fs.readdirSync(dirPath);

    const videos = files.filter(f =>
      f.toLowerCase().includes("efootball") && f.endsWith(".mp4")
    );

    return {
      statusCode: 200,
      body: JSON.stringify(videos)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify([])
    };
  }
};

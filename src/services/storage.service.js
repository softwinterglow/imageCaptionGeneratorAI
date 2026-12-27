const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(fileBuffer, fileName) {
  const response = await client.files.upload({
    file: await toFile(fileBuffer, fileName),
    fileName: fileName,
    folder:"imageCaptionGenerator"
  });

  return response;
}

module.exports = uploadFile;

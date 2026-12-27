const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateCaption(base64ImageFile, mimeType = "image/jpeg") {
  const contents = [
    {
      inlineData: {
        mimeType: mimeType,
        data: base64ImageFile,
      },
    },
    { text: "Caption this image." },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: contents,
    config:{
      systemInstruction: `You are an image caption generator. Write one short, natural, relatable caption for the image in 5–12 words.
       Focus on the mood, vibe, or moment rather than listing objects. Return only the caption with no quotes, hashtags, or extra text.
`,
    }
  });

  return response.text;
}

module.exports = generateCaption;

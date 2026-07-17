import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

  const prompt = `
You are a virtual assistant named ${assistantName} created by ${userName}.

You are not Google. Behave like a voice assistant.

Always reply ONLY in valid JSON.

Format:

{
  "type":"general | google-search | youtube-search | youtube-play | get-time | get-date | get-day | get-month | calculator-open | instagram-open | facebook-open | weather-show",
  "userInput":"original input (remove assistant name if present)",
  "response":"short spoken response"
}

Rules:
- If user asks factual question => type = general
- Google search => google-search
- YouTube search => youtube-search
- Play song/video => youtube-play
- Open calculator => calculator-open
- Open Instagram => instagram-open
- Open Facebook => facebook-open
- Weather => weather-show
- Current time => get-time
- Current date => get-date
- Current day => get-day
- Current month => get-month

If someone asks "Who created you?" answer using "${userName}"

User Input:
${command}

Remember:
Return ONLY JSON.
`;

  try {
    const result = await axios.post(
      apiUrl,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 120000,
      }
    );

    return result.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.log("=========================");
    console.log("Gemini Error");

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Data:", error.response.data);
    } else {
      console.log(error.message);
    }

    return JSON.stringify({
      type: "general",
      userInput: command,
      response: "Sorry, something went wrong.",
    });
  }
};

export default geminiResponse;
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function runEvaluation(prompt) {
  try {
    console.log("Checking API key...", process.env.GEMINI_API_KEY ? "Found" : "Not found");
    
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY environment variable is not set");
    }

    console.log("Initializing Gemini AI...");
    console.log("Prompt being sent:", prompt.substring(0, 300) + "...");
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // Try the most basic model names that should work
    const modelNames = [
      "gemini-1.5-flash-8b",
      "gemini-1.5-flash-002",
      "gemini-1.5-pro-002",
      "gemini-1.5-flash",
      "gemini-1.5-pro"
    ];
    
    let lastError;
    for (const modelName of modelNames) {
      try {
        console.log(`Trying model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const responseText = response.text();

        console.log("SUCCESS! Gemini response received:", responseText);

        // Try to extract JSON from the response
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          console.log("No JSON found in response, using fallback");
          throw new Error("No valid JSON found in AI response");
        }

        const parsedResult = JSON.parse(jsonMatch[0]);
        console.log("Successfully parsed JSON response:", parsedResult);
        return parsedResult;
      } catch (error) {
        console.log(`Model ${modelName} failed:`, error.message);
        
        // Check for specific error types
        if (error.message.includes('quota') || error.message.includes('QUOTA')) {
          console.error("QUOTA ERROR: Your API key has exceeded its quota limits");
        } else if (error.message.includes('403')) {
          console.error("PERMISSION ERROR: Your API key doesn't have permission to use this model");
        } else if (error.message.includes('401')) {
          console.error("AUTH ERROR: Your API key is invalid or expired");
        }
        
        lastError = error;
        continue;
      }
    }
    
    throw lastError;
  } catch (error) {
    console.error("Gemini API error:", error.message);
    
    // Check if it's a quota or permission issue
    if (error.message.includes('quota') || error.message.includes('QUOTA')) {
      return {
        score: 6,
        concept_clarity: 6,
        accuracy: 6,
        strengths: ["Answer shows understanding of the topic"],
        weaknesses: ["API quota exceeded - unable to provide detailed evaluation"],
        skill_level: "Intermediate",
        improvement_tips: ["API quota limit reached. Please try again later or upgrade your plan."]
      };
    }
    
    // Return a fallback response if AI fails
    return {
      score: 5,
      concept_clarity: 5,
      accuracy: 5,
      strengths: ["Answer provided shows basic understanding"],
      weaknesses: ["Could not evaluate properly due to AI service error"],
      skill_level: "Intermediate",
      improvement_tips: ["Please try again later", "AI evaluation service is temporarily unavailable"]
    };
  }
}
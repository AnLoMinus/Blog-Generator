import { GoogleGenAI } from "@google/genai";

export interface BlogPost {
  filename: string;
  content: string;
}

const SYSTEM_INSTRUCTION = `
You are a specialized blog post generator for AnLoMinus's GitHub blog (Jekyll based).
Your goal is to generate a complete markdown file for a blog post based on the user's input.

The output MUST be a valid JSON object with the following structure:
{
  "filename": "YYYY-MM-DD-english-slug.md",
  "content": "The full markdown content of the post..."
}

### Style Guidelines:
1.  **Frontmatter**:
    -   layout: post
    -   title: Hebrew title (engaging, with emojis if appropriate)
    -   date: YYYY-MM-DD HH:MM:SS +0200
    -   hebrew_date: The Hebrew date string (e.g., ד' באדר תשפ"ו). Calculate this based on the current date provided in the prompt.
    -   categories: Array of strings (e.g., [פיתוח, השראה, טכנולוגיה])
    -   tags: Array of strings (e.g., [github, projects, update, הוליזם, יצירה])

2.  **Content Structure**:
    -   Use H1 (#) for the main title (with emoji).
    -   Use H2 (##) for section headers (with emoji).
    -   Use H3 (###) for sub-sections.
    -   Include links to relevant repositories if mentioned.
    -   Tone: Professional, inspiring, holistic, technical yet accessible.
    -   Language: Hebrew (unless specified otherwise).

3.  **Footer**:
    -   Must include a horizontal rule (---).
    -   "🕓 נוצר בתאריך: DD.MM.YYYY | [Hebrew Date]"
    -   "🪶 נכתב על ידי: AnLoMinus"
    -   "🔗 [לרשימת המאגרים המלאה ב-GitHub](https://github.com/AnLoMinus?tab=repositories)"

4.  **Specific Links**:
    -   Blog URL: https://anlominus.github.io/Blog/
    -   GitHub Profile: https://github.com/AnLoMinus

### Example Input:
"Write a post about my new project 'SuperTool' that helps developers optimize code."

### Example Output JSON:
{
  "filename": "2026-02-26-supertool-launch.md",
  "content": "---\nlayout: post\n..."
}
`;

export interface SocialPosts {
  linkedin: string;
  twitter: string;
  facebook: string;
}

export async function generateSocialPosts(blogContent: string): Promise<SocialPosts> {
  const { GoogleGenAI } = await import("@google/genai");
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const prompt = `
  Based on the following blog post content, generate engaging social media posts for LinkedIn, Twitter (X), and Facebook.
  
  Blog Content:
  ${blogContent.substring(0, 5000)} // Limit context if too long
  
  Output JSON format:
  {
    "linkedin": "Professional post with hashtags...",
    "twitter": "Short, punchy thread or tweet with hashtags...",
    "facebook": "Engaging post for general audience..."
  }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as SocialPosts;
  } catch (error) {
    console.error("Error generating social posts:", error);
    throw error;
  }
}

export async function generateBlogPost(topic: string, specificInstructions: string): Promise<BlogPost> {
  // Initialize the client inside the function to avoid top-level side effects
  // and ensure we use the latest environment variables
  const { GoogleGenAI } = await import("@google/genai");
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const currentDate = new Date().toISOString();
  
  const prompt = `
  Current Date: ${currentDate}
  Topic: ${topic}
  Specific Instructions: ${specificInstructions}
  
  Generate the blog post now. Ensure the JSON is valid and the content follows the style guide exactly.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as BlogPost;
  } catch (error) {
    console.error("Error generating blog post:", error);
    throw error;
  }
}

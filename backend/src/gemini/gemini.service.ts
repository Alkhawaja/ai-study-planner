import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google-cloud/generative-ai';

/**
 * Gemini integration service for study plan generation, goal creation, and quiz generation
 */
@Injectable()
export class GeminiService {
  private client: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    this.client = new GoogleGenerativeAI({ apiKey });
    this.model = this.client.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  /**
   * Generate personalized study schedule using Gemini
   */
  async generateSchedule(
    subject: string,
    description: string,
    durationDays: number,
  ): Promise<Record<string, any>> {
    const prompt = `Create a detailed ${durationDays}-day study schedule for learning "${subject}". 
    Context: ${description}
    
    Return a JSON object where keys are days (Day 1, Day 2, etc.) and values are objects with fields:
    - topic: main topic for the day
    - duration_minutes: study duration (30-120)
    - subtopics: array of 2-3 subtopics
    
    Make it challenging but achievable.`;

    try {
      const response = await this.model.generateContent(prompt);
      const text = response.response.text();
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return { "Day 1": { topic: "Introduction", duration_minutes: 60, subtopics: ["Overview"] } };
    } catch (error) {
      console.error('Gemini schedule generation error:', error);
      return {};
    }
  }

  /**
   * Generate learning goals for a subject
   */
  async generateLearningGoals(subject: string): Promise<string[]> {
    const prompt = `Generate 5 SMART learning goals for someone studying "${subject}". 
    Return as a JSON array of strings, e.g., ["Goal 1", "Goal 2", ...].
    Keep each goal concise and achievable within 7 days.`;

    try {
      const response = await this.model.generateContent(prompt);
      const text = response.response.text();
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return ["Complete course overview", "Master core concepts", "Practice exercises"];
    } catch (error) {
      console.error('Gemini goals generation error:', error);
      return [];
    }
  }

  /**
   * Generate quiz for a topic
   */
  async generateQuiz(topic: string): Promise<any[]> {
    const prompt = `Generate 3 multiple-choice quiz questions about "${topic}".
    Return as a JSON array with objects:
    { "question": "...", "options": ["A", "B", "C", "D"], "correct": "A" }`;

    try {
      const response = await this.model.generateContent(prompt);
      const text = response.response.text();
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return [];
    } catch (error) {
      console.error('Gemini quiz generation error:', error);
      return [];
    }
  }

  /**
   * Get spaced repetition recommendation
   */
  async getSpacedRepetitionAdvice(topic: string, daysAgo: number): Promise<string> {
    const prompt = `The user last studied "${topic}" ${daysAgo} days ago. 
    Should they review it today using spaced repetition? Respond with "recommend" or "skip" and a brief reason.`;

    try {
      const response = await this.model.generateContent(prompt);
      return response.response.text();
    } catch (error) {
      console.error('Gemini spaced repetition error:', error);
      return 'skip';
    }
  }
}

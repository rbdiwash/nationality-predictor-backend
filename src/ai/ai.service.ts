import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private gemini: GoogleGenerativeAI;
  private readonly modelName: string;

  constructor(private prisma: PrismaService) {
    this.gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
    // Allow overriding the Gemini model via env; default to a supported preview model
    this.modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
    
  }

  async generateInsight(
    name: string,
    countries: Array<{ countryCode: string; probability: number }>,
  ): Promise<string> {
    // Check if insight already exists
    const nameRecord = await this.prisma.name.findUnique({
      where: { name },
      include: { insight: true },
    });

    if (nameRecord?.insight) {
      this.logger.log(`Returning cached insight for name: ${name}`);
      return nameRecord.insight.aiExplanation;
    }

    try {
      // Format countries for prompt
      const topCountries = countries
        .sort((a, b) => b.probability - a.probability)
        .slice(0, 5)
        .map((c) => `${c.countryCode}: ${(c.probability * 100).toFixed(1)}%`)
        .join(', ');
      console.log(name, topCountries);
      const prompt = `Analyze the name "${name}" and explain why it might be associated with these countries based on probability: ${topCountries}. 

Provide a brief, insightful explanation (2-3 sentences) about:
1. Linguistic patterns or origins that connect this name to these regions
2. Cultural or historical factors that might explain the distribution
3. Any interesting observations about the name's geographic spread

Keep it informative but concise, and avoid making definitive claims about the person's actual nationality. Don't make it too long or too short. It should be 5-6 sentences.`;

      this.logger.log(
        `Generating AI insight for name: ${name} using Gemini model: ${this.modelName}`,
      );

      const model = this.gemini.getGenerativeModel({ model: this.modelName });
      const completion = await model.generateContent(prompt);
      const response = await completion.response;
      let insight = response.text()?.trim();


      if (!insight) {
        this.logger.warn(
          `Gemini returned no text (finish reason: ${completion.response?.candidates?.[0]?.finishReason ?? 'unknown'})`,
        );
        insight = 'Unable to generate insight.';
      }

      // Save insight to database
      if (nameRecord) {
        await this.prisma.nameInsight.create({
          data: {
            nameId: nameRecord.id,
            aiExplanation: insight,
          },
        });
      }

      return insight;
    } catch (error) {
      this.logger.error(`Error generating AI insight: ${error.message}`, error.stack);
      return 'Unable to generate insight at this time.';
    }
  }
}


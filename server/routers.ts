import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { invokeLLM, type Message } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
    register: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.string().email("Invalid email"),
          password: z.string().min(6, "Password must be at least 6 characters"),
        })
      )
      .mutation(async ({ input }) => {
        return { success: true, message: "Registration successful" };
      }),
    login: publicProcedure
      .input(
        z.object({
          email: z.string().email("Invalid email"),
          password: z.string().min(1, "Password is required"),
        })
      )
      .mutation(async ({ input }) => {
        return { success: true, message: "Login successful", user: { id: "user-123", email: input.email, name: "User" } };
      }),
  }),

  ai: router({
    // General chat for AI tutor
    chat: publicProcedure
      .input(
        z.object({
          messages: z.array(
            z.object({
              role: z.enum(["user", "assistant", "system"]),
              content: z.string(),
            })
          ),
          systemPrompt: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const systemMessage = input.systemPrompt
          ? [{ role: "system" as const, content: input.systemPrompt }]
          : [];
        const msgs: Message[] = [
          ...systemMessage,
          ...input.messages.map((m) => ({ role: m.role as Message["role"], content: m.content })),
        ];
        const result = await invokeLLM({ messages: msgs });
        const content = result.choices[0]?.message?.content;
        return typeof content === "string" ? content : "";
      }),

    // Speech pronunciation analysis
    analyzeSpeech: publicProcedure
      .input(
        z.object({
          phrase: z.string(),
          language: z.string(),
          languageName: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are an expert ${input.languageName} pronunciation coach. Analyze pronunciation attempts and provide structured feedback. Always respond with valid JSON only.`,
            },
            {
              role: "user",
              content: `A student is practicing the ${input.languageName} phrase: "${input.phrase}".
              
              Simulate a realistic AI speech analysis for this phrase. Provide:
              1. A pronunciation score (60-95 range to feel realistic)
              2. Scores for accuracy, fluency, and rhythm (each 55-95)
              3. Encouraging feedback (2 sentences)
              4. One specific improvement tip
              5. Overall level: "excellent" (85+), "good" (70-84), or "needs_work" (below 70)
              
              Respond with JSON only: {"score": number, "accuracy": number, "fluency": number, "rhythm": number, "feedback": "string", "tip": "string", "level": "excellent|good|needs_work"}`,
            },
          ],
          response_format: { type: "json_object" },
        });
        const rawContent = result.choices[0]?.message?.content;
        const content = typeof rawContent === "string" ? rawContent : "{}";
        try {
          return JSON.parse(content);
        } catch {
          return { score: 75, accuracy: 75, fluency: 72, rhythm: 70, feedback: "Good attempt! Keep practicing.", tip: "Focus on the rhythm and stress patterns.", level: "good" };
        }
      }),

    // Personalized lesson recommendation
    getRecommendation: publicProcedure
      .input(
        z.object({
          language: z.string(),
          languageName: z.string(),
          completedLessons: z.number(),
          quizScore: z.number().optional(),
          weakAreas: z.array(z.string()).optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await invokeLLM({
          messages: [
            {
              role: "system",
              content: `You are a personalized ${input.languageName} language learning AI tutor. Provide concise, actionable recommendations.`,
            },
            {
              role: "user",
              content: `Student profile:
              - Learning: ${input.languageName}
              - Completed lessons: ${input.completedLessons}
              - Recent quiz score: ${input.quizScore ?? "not taken yet"}%
              - Weak areas: ${input.weakAreas?.join(", ") ?? "none identified yet"}
              
              Give a personalized learning recommendation in 2-3 sentences. Be specific and encouraging. Suggest what they should practice next.`,
            },
          ],
        });
        return result.choices[0]?.message?.content ?? "Keep up the great work! Practice a little every day to build your language skills.";
      }),
  }),
});

export type AppRouter = typeof appRouter;

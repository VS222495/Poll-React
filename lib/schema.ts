import { z } from "zod";

export const participantSchema = z.object({
  id: z.string(),
  username: z.string(),
  joinedAt: z.string(),
});

export const pollSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  createdAt: z.string(),
  participants: z.array(participantSchema),
  winner: participantSchema.nullable(),
});

export const pollListSchema = z.object({
  success: z.literal(true),
  data: z.array(pollSchema),
  count: z.number(),
});

export const newPollSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().min(3, "Description must be at least 3 characters"),
});

export const newParticipantSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
});

export type Poll = z.infer<typeof pollSchema>;
export type NewPollForm = z.infer<typeof newPollSchema>;
export type NewParticipantForm = z.infer<typeof newParticipantSchema>;

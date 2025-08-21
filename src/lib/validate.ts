import { z } from 'zod';

export const InitSchema = z.object({ subscriptionId: z.string().uuid().optional() });
export const AcceptSchema = z.object({ cancellationId: z.string().uuid() });
export const ReasonSchema = z.object({
  cancellationId: z.string().uuid(),
  subscriptionId: z.string().uuid(),
  reason: z.string().min(1).max(1000)
});

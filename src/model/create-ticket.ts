import { z } from 'zod';

export const createTicketRequestSchema = z.object({
  cinema_id: z.string().min(1),
  schedule_id: z.string().min(1),
  seats: z.array(z.string()).min(1),
  edc_id: z.string().min(1),
  amount: z.number().nonnegative(),
});

export type CreateTicketRequest = z.infer<typeof createTicketRequestSchema>;

export const createTicketResponseSchema = z.object({
  status: z.string(),
  data: z.object({
    is_success: z.boolean(),
    transactionId: z.string().optional(),
    result: z
      .object({
        qrContent: z.string().optional(),
        paymentUrl: z.string().optional(),
        vaNumber: z.string().optional(),
      })
      .optional(),
  }),
  accessTime: z.string().optional(),
});

export type CreateTicketResponse = z.infer<typeof createTicketResponseSchema>;

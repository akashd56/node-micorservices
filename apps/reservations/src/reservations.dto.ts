import z from "zod";
import { isValidObjectId } from "mongoose";

const objectId = z.string().refine(isValidObjectId, {
  error: "invalid objectid",
});

const createReservationSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  userId: objectId,
  invoiceId: objectId,
});

type CreateReservationDto = z.infer<typeof createReservationSchema>;

export { type CreateReservationDto, createReservationSchema };

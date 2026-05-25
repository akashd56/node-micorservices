import { model, Schema, type InferSchemaType } from "mongoose";

const reservationSchema = new Schema(
  {
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    userId: { type: Schema.Types.ObjectId, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export type Reservation = InferSchemaType<typeof reservationSchema>;
export ReservationModel = model('Reservation', reservationSchema)

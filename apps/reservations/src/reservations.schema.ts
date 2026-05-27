import { model, Schema, type InferSchemaType } from "mongoose";

const reservationSchema = new Schema(
  {
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    userId: { type: Schema.Types.ObjectId, required: true },
    invoiceId: { type: Schema.Types.ObjectId, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

type Reservation = InferSchemaType<typeof reservationSchema>;
const ReservationModel = model("Reservation", reservationSchema);

export { type Reservation, ReservationModel };

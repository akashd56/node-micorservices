import { ReservationModel } from "./reservations.schema.js";
import type { Request, Response } from "express";

import { HttpStatus } from "@node-ms/common";
import { NotFoundError } from "../../../libs/common/src/utils/errors.js";

const createReservation = async (req: Request, res: Response) => {
  const { startDate, endDate, userId, invoiceId } = req.body;

  const reservation = await ReservationModel.create({
    startDate,
    endDate,
    userId,
    invoiceId,
  });

  return res.status(HttpStatus.CREATED).json(reservation);
};

const getReservations = async (_req: Request, res: Response) => {
  const reservations = await ReservationModel.find({});
  return res.status(HttpStatus.OK).json(reservations);
};

const getReservation = async (req: Request, res: Response) => {
  const { id } = req.params;

  const reservation = await ReservationModel.findById(id);

  if (!reservation) {
    throw new NotFoundError("reservation not found");
  }

  return res.status(HttpStatus.OK).json(reservation);
};

export { createReservation, getReservations, getReservation };

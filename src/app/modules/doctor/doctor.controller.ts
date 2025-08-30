import { Request, Response } from "express";
import catchAsync from "../../../shared/catchAsync";
import { DoctorService } from "./doctor.service";
import sendResponse from "../../../shared/sendResponse";

const updateIntoDb = catchAsync(async (req: Request, res: Response) => {
  const result = await DoctorService.updateIntoDb(req.params.id, req.body);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Doctor updated",
    data: result,
  });
});

export const DoctorController = {
  updateIntoDb,
};

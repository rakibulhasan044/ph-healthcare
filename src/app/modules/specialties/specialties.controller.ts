import { Request, Response } from "express";
import catchAsync from "../../../shared/catchAsync";
import { SpecialtiesService } from "./specialties.service";
import sendResponse from "../../../shared/sendResponse";

const insertIntoDb = catchAsync(async(req: Request,res: Response) => {
    const result = await SpecialtiesService.insertIntoDb(req)

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "insert into db",
        data: result
    })

})

const getAllSpecialties = catchAsync(async(req: Request,res: Response) => {
    const result = await SpecialtiesService.getAllSpecialties()

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "All specialties fetched",
        data: result
    })

})

const deleteSpecialties = catchAsync(async(req: Request, res: Response) => {
    const result = await SpecialtiesService.deleteSpecialties(req.params.id)

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Specialties deleted",
        data: null
    })
})

export const SpecialtiesController = {
    insertIntoDb,
    getAllSpecialties,
    deleteSpecialties
}
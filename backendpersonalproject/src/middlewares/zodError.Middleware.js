import {z} from "zod"
import createHttpError from "http-errors"

export default (err,req,res,next)=>{
    if(err instanceof z.ZodError) {
        const badReq = new createHttpError.BadRequest("validate error")
        badReq.details = z.flattenError(err).fieldErrors

        return next(badReq)
    }
    next(err)
}
export default (err,req,res,next)=>{
    const statusCode = err.statusCode || 500
    const message = err.message || "Internal server error"
    const details = err.details || null
    
    console.log(err)

    res.status(statusCode).json({message,success:false})
}
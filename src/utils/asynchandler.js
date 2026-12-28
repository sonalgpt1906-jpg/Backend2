const asyncHandler = (requestHandler) => {
   return (req,res,next) => {
        Promise.resolve(requestHandler(req , res , next)).catch((err) => next(err))
   }
}




export {asyncHandler}






// const asyncHandler = (fn) => async(req, res, next) => {
//     try{
//           await fn(req, res, next)
//     }catch(error){
//         res.status(error.code || 500).json({
//             success: false,
//             message: error.message
//         })
//     }
// }
 // higher order function: bo fn jo fn ko as a parameter accept kr lete hai and return kr sakte hai
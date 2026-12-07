const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
  }
}




export {asyncHandler}

// THESE THREE LINES ARE DIFFERENT WAYS OF WRITING ASYNC HANDLER FUNCTION. ITS NOT CODE OF ANY USE.
// const asyncHandler = () => {}
// const asyncHandler = (func) => () =>{}
// const asyncHandler = (func) => async() =>{}


  // OTHER WAY OF WRITING ASYNC HANDLER WITH TRY CATCH BLOCK

// const asyncHandler = (fn) => async (req, res, next) => {
//   try {
//     await fn(req, res, next);
//   } catch (error) {
//     res.status(err.code || 500).json({
//       success: false,
//       message: err.message 
//     });
//   }
// }
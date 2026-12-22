export function errorHandler(e, req, res, next){
   console.log(e.message)
   return res.status(500).json({message: "Internal server error"})
}
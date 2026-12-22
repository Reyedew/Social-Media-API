import jwt from "jsonwebtoken"

export function authenticate(req, res, next){
    try{
    const auth = req.headers.authorization
    if(!auth || !auth.startsWith("Bearer ")){
        return res.sendStatus(401)
    }
    const AccessToken = auth.split(" ")[1]
    const check = jwt.verify(AccessToken, process.env.ACCESS_TOKEN_SECRET )
    
   
    req.user = check
    next()
}catch(e){
    return res.sendStatus(401)
}
}
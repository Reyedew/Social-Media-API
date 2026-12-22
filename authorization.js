export function isAdmin(req, res, next){
    const {role} = req.user
    if(role !== "Admin"){
        return res.sendStatus(403)
    }
    next()
}
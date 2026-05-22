
import config from "../config";
import type { Ruser, User } from "../types";
import jwt from "jsonwebtoken"

export const singToken = (payload: Ruser ) =>{

        const accessToken = jwt.sign(payload, config.jwt_secret, {
            expiresIn : "1d"
        })

        const refreshToken = jwt.sign(payload, config.resfresh_secret, {
            expiresIn: "7d"
        })

        return {accessToken, refreshToken}; 


}
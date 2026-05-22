import dotenv from "dotenv"
import {env} from "process"


dotenv.config({quiet : true})

const config = {

    connectionString: env.CONNECTION_STRING as string ,
    port:env.PORT ,
    environment: env.node_env,
    jwt_secret: env.JWT_SECRET,
    resfresh_secret:env.JWT_REFRESH
}

export default config ; 
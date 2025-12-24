import * as dotenv from 'dotenv'

export const getEnv = () => {
dotenv.config({
    override:true,
   //config dynamic execution on a specific environment 
    path:`src/utilities/env/.env.${process.env.ENV}`  
});

}


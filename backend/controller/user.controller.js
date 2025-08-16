import logger from 'winston';
import asynchandler from '../utils/asynchandler.js';
const reguser = asynchandler( async(req, res) =>{
    res.status(200)
    .json({
        message : 'User registered successfully',
    })
    logger.info(JSON.stringify(res.status));
    return
})


export default reguser;
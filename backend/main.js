import express from 'express';
import logger from './utils/logger.js';

 const main = express();


import router from './routes/user.router.js';


main.use('/user', router);


export default main;
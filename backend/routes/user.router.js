import express from 'express';
import reguser from '../controller/user.controller.js';

 const router = express.Router();

router.route('/register').post(reguser);


export default router;
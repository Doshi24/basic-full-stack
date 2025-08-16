import express from 'express';
import connectdb from './utils/dbconfig.js';
import dotenv from 'dotenv';
import main from './main.js';
import logger from './utils/logger.js';
dotenv.config({
    path: './.env'
});

const app = express();

// app.get('/', (req, res) =>{
//     res.send('server is ready')
// });
// app.get('/api/jokes', (req,res) =>{
//     const jokes = [
//         {
//             "id" : "1", 
//             "content" : "this is a joke 1"
//         },
//         {
//             "id" : "2", 
//             "content" : "this is a joke 2"
//         },
//         {
//             "id" : "3", 
//             "content" : "this is a joke 3"
//         },
//         {
//             "id" : "4", 
//             "content" : "this is a joke 4"
//         },]
//     res.send(jokes)
    
// })
connectdb()
.then(() => {

        try {
            main.listen(process.env.PORT, () => {
                console.log(`Server is running on port ${process.env.PORT}`);
                logger.info(`http://localhost:${process.env.PORT}`);
                
            }); 
        } catch (error) {
            console.log('Error while starting the server :', error.message);
            logger.error(`Error while starting the server: ${error.message}`);
        }
})
.catch((error) => {
    console.log('Error Occured', error.message);
});

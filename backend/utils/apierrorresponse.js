class API_ERROR extends Error {
    constructor(
        statuscode,
        message = "Internal Server Error",
        error = [],
        stack =""
    ){
        super(message)
        this.statuscode = statuscode;
        this.error = error,
        this.data  = null,
        this.message = message;
        this.stack = stack;


        if (stack) {
            this.stack = stack
        }else{
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export default API_ERROR;
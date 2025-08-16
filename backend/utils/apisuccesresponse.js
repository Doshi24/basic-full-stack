class API_SUCCESS_RESPONSE{
    constructor(
        statuscode,
        message = "Success",
        data = "",
    ){
        this.statuscode = statuscode;
        this.message = message;
        this.data = data;
        this.success = statuscode < 400
        if (data) {
            this.data = data;
        } else {
            this.data = null;
        }       
    }
}

export default API_SUCCESS_RESPONSE;
class ExpressError extends Error {
    constructor(statusCode, message) {
        super();                  // call parent Error class
        this.statusCode = statusCode;
        this.message = message;   // ✅ fixed typo
    }
}

module.exports = ExpressError;

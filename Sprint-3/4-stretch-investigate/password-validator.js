function passwordValidator(password) {
    return password.length < 5 ? false : true
}
if (typeof password !== "string") {return false}
//check minimum length
if (password.length < 5) {return false} 

//check for at least one uppercase letter
if (!/[A-Z]/.test(password)) {return false}

//check for at least one lowercase letter
if (!/[a-z]/.test(password)) {return false}

//check for digit
if (!/[0-9]/.test(password)) {return false}

//check for special character
if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {return false}

//check for special character
if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {return false}

//check for whitespace
if (/\s/.test(password)) {return false}

return true
}   


module.exports = passwordValidator;
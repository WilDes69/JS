function generate(){
    let length = document.getElementById("numbers").value;
    let charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890-=[]/,!@#$%^&*()_+?><|}{:"
    let password = "";
    for(let i=0; i<length; i++){
        let random_index = Math.floor(Math.random()*charset.length);
        password+=charset[random_index];
    }
    document.getElementById("generatedpassword").value = password;
}
const passwordBox=document.getElementById("password");

let length=12;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers   = "0123456789";
const special   = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
 
const allChar=  uppercase +lowercase +numbers +special;

function createpassword(){
    let password="";
    password+=uppercase[Math.floor(Math.random() * uppercase.length)];
    password+=lowercase[Math.floor(Math.random() * lowercase.length)];
    password+=numbers [Math.floor(Math.random() * numbers .length)];
    password+=special[Math.floor(Math.random() * special.length)];

    while(length>password.length){
     password+=allChar[Math.floor(Math.random() * allChar.length)];

        
    }

    passwordBox.value=password;

}


function copyPassword(){
    passwordBox.select();
    document.execCommand("copy");

}







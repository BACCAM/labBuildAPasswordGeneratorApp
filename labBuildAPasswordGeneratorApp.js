function generatePassword(length) {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let password = "";
    for(let i = 0; i < length; i++) {
      let randChar = chars[Math.floor(Math.random() * chars.length)];
      password+= randChar;
    }
    return password;
  }
  
  let password = generatePassword(9);
  console.log("Generated password: " + password);
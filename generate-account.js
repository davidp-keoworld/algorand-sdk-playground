const algosdk = require("algosdk");

// Crear una nueva cuenta
const account = algosdk.generateAccount();
console.log("Dirección de la cuenta:", account.addr);
console.log("Dirección de la cuenta::", account.addr.toString());
console.log("Clave privada de la cuenta:", account.addr.publicKey);


// Obtener el mnemónico (12 palabras) para guardar la clave privada
const mnemonic = algosdk.secretKeyToMnemonic(account.sk);
console.log("Frase mnemónica:", mnemonic);

/**

const arr = new Uint8Array(array);

const str = encodeAddress(arr);
console.log(str);

 */
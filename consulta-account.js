const { default: algosdk } = require("algosdk");

// sandbox
const algodToken = ""; // Para Algonode, el token es vacío
const algodServer = "https://testnet-api.algonode.cloud";
const algodPort = "";

// Instantiate the algod wrapper
const algodClient = new algosdk.Algodv2(algodToken, algodServer, algodPort);

/**/
 const mnemonic = "base absent wrap spatial pave custom confirm dentist liar december birth invite leopard venue test record cabbage surround grape corn bean recycle repair above diesel";
//const mnemonic = "tumble math pistol purse noise broom wedding swift inch half purity merry century open industry enable flash palace script hotel unhappy stamp found ability rifle"
const account = algosdk.mnemonicToSecretKey(mnemonic);

(async () => {
  let account_info = (await algodClient.accountInformation(account.addr).do());
  console.log(account_info);
})().catch(e => {
    console.log(e);
});


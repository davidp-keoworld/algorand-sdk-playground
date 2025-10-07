/* Basic Algos transaction */
const { default: algosdk } = require("algosdk");

// sandbox
const algodToken = ""; // Para Algonode, el token es vacío
const algodServer = "https://testnet-api.algonode.cloud";
const algodPort = "";

// Instantiate the algod wrapper
const algodClient = new algosdk.Algodv2(algodToken, algodServer, algodPort);

/* Get sender address */
const senderMnemonic = "base absent wrap spatial pave custom confirm dentist liar december birth invite leopard venue test record cabbage surround grape corn bean recycle repair above diesel";
const senderAccount = algosdk.mnemonicToSecretKey(senderMnemonic);

const receiverAddress = "ZU4GALY4EYDKD44NBQOH5I7BTRNOIES2JII42HRTC5IHLGAIGTIWV6OFFM";
//const receiverMnemonic = "tumble math pistol purse noise broom wedding swift inch half purity merry century open industry enable flash palace script hotel unhappy stamp found ability rifle";
//const receiverAccount = algosdk.mnemonicToSecretKey(senderMnemonic);

const main = async () => {
  try {
    /* Build First Transaction */
    const suggestedParams = await algodClient.getTransactionParams().do();
    const params = {
      suggestedParams,
      //amount: algosdk.algosToMicroalgos(1), // Monto en microalgos (1 ALGO)
      amount: 10000, // Monto en microalgos (1 ALGO)
      note: new Uint8Array(Buffer.from('hello world')),
      sender: senderAccount.addr.toString(),
      receiver: receiverAddress, 
    }
    console.log("Parámetros de la transacción:", params);
    const transaction = algosdk.makePaymentTxnWithSuggestedParamsFromObject(params);
    console.log("Transacción de pago:", transaction);

    /* Sign First Transaction */
    const signedTxn = transaction.signTxn(senderAccount.sk);
    console.log('Transacción firmada:', signedTxn);

    /* Submit the Transaction */
    const data = await algodClient.sendRawTransaction(signedTxn).do();
    console.log(`Transacción enviada. ID: ${data.txid}`, data);

    const confirmedTxn = await algosdk.waitForConfirmation(algodClient, data.txid, 4);
    console.log("Transacción confirmada:", confirmedTxn);
  } catch (error) {
    console.error("Error durante la transacción:", error);
  }
};

main();
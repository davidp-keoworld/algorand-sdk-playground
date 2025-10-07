const { default: algosdk } = require("algosdk");

// sandbox
const algodToken = ""; // Para Algonode, el token es vacío
const algodServer = "https://testnet-api.algonode.cloud";
const algodPort = "";

// Instantiate the algod wrapper
const algodClient = new algosdk.Algodv2(algodToken, algodServer, algodPort);


/* Get creator address */
const mnemonic = "base absent wrap spatial pave custom confirm dentist liar december birth invite leopard venue test record cabbage surround grape corn bean recycle repair above diesel";
const creator = algosdk.mnemonicToSecretKey(mnemonic);

const createAsset = async () => {
  const suggestedParams = await algodClient.getTransactionParams().do();
  const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
    //from: creator.addr,
    sender: creator.addr.toString(),
    suggestedParams,
    defaultFrozen: false,
    unitName: 'BRLINV',
    assetName: 'Brasil Real Invoice 2',
    manager: creator.addr.toString(),
    reserve: creator.addr.toString(),
    freeze: creator.addr.toString(),
    clawback: creator.addr.toString(),
    assetURL: 'http://path/to/my/asset/details',
    total: 1,
    decimals: 0,
  });
  console.log("Transacción de creación de asset:", txn);
  
  //const signedTxn = txn.signTxn(creator.privateKey);
  const signedTxn = txn.signTxn(creator.sk);
  /*await algodClient.sendRawTransaction(signedTxn).do();
  const result = await algosdk.waitForConfirmation(
    algodClient,
    txn.txID().toString(),
    3
  );
  console.log('Transacción confirmada:', result);*/
      /* Submit the Transaction */
  const data = await algodClient.sendRawTransaction(signedTxn).do();
  console.log(`Transacción enviada. ID: ${data.txid}`, data);
  const result = await algosdk.waitForConfirmation(algodClient, data.txid, 3);
  console.log("Transacción confirmada:", result);
    
  const assetIndex = result['asset-index'];
  console.log(`Asset ID created: ${assetIndex}`);
}

createAsset();
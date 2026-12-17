import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const alice = await provider.getSigner(0);

// Adresse publique de Bob utilis�e � l'�tape 3
const bobAddr = "0x7Fc9187A124766084690100A1fEF6CA31AD3A6A2";

try {
    // 1. D�sactiver le minage automatique
    await provider.send("evm_setAutomine", [false]);
    console.log("Minage automatique d�sactiv�.");

    // 2. Envoyer deux transactions de 1 wei
    const tx1 = await alice.sendTransaction({
        to: bobAddr,
        value: 1n
    });

    const tx2 = await alice.sendTransaction({
        to: bobAddr,
        value: 1n
    });

    console.log("Transaction 1 :", tx1.hash);
    console.log("Transaction 2 :", tx2.hash);
    console.log("Deux transactions en attente.");

    // 3. Miner manuellement un bloc
    await provider.send("evm_mine", []);
    console.log("Bloc min� manuellement !");

    // 4. Lire le dernier bloc
    const b = await provider.send("eth_getBlockByNumber", ["latest", false]);

    console.log("Nombre de transactions dans le bloc :", b.transactions.length);
    console.log("Num�ro du bloc :", parseInt(b.number, 16));

} finally {
    // R�activer le minage automatique
    await provider.send("evm_setAutomine", [true]);
    console.log("Minage automatique r�activ�.");
}

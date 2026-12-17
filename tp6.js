import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

const alice = await provider.getSigner(0);
const aliceAddress = await alice.getAddress();

const bob = ethers.Wallet.createRandom().connect(provider);

console.log("Adresse Alice :", aliceAddress);
console.log("Adresse Bob :", bob.address);

const tx = await alice.sendTransaction({
    to: bob.address,
    value: ethers.parseEther("1.5")
});

console.log("Transaction envoyée :", tx.hash);

const recu = await tx.wait();

console.log("Bloc :", recu.blockNumber);
console.log("Gaz utilisé :", recu.gasUsed.toString());

const soldeBob = await provider.getBalance(bob.address);
console.log("Solde Bob :", ethers.formatEther(soldeBob), "ETH");

const nonceAlice = await provider.getTransactionCount(aliceAddress);
console.log("Nonce Alice :", nonceAlice);

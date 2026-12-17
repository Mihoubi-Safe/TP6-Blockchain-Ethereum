import { ethers } from "ethers";

const w = ethers.Wallet.createRandom();

console.log("Cle privee :", w.privateKey);
console.log("Cle publique :", w.signingKey.publicKey);
console.log("Adresse :", w.address);
console.log("Phrase :", w.mnemonic.phrase);

console.log("\n--- OBSERVATIONS ---");
console.log("Longueur cle privee :", w.privateKey.slice(2).length);
console.log("Longueur cle publique :", w.signingKey.publicKey.slice(2).length);
console.log("Prefixe cle publique :", w.signingKey.publicKey.slice(0, 4));
console.log("Longueur adresse :", w.address.slice(2).length);
console.log("Adresse checksum :", w.address);
console.log("Nombre de mots :", w.mnemonic.phrase.split(" ").length);

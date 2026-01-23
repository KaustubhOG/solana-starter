import { Commitment, Connection, Keypair, PublicKey } from "@solana/web3.js";
import wallet from "../turbin3-wallet.json";
import { getOrCreateAssociatedTokenAccount, transfer } from "@solana/spl-token";

const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

const mint = new PublicKey("AHyyquHjthKHr6PqAQELWAs4NuPCUDuYW3d27884WmT6");
const to = new PublicKey("Gi1kdfMhvLtjHLpLiWqQaM6AqveErQ8tXWdAanfEHSKH");

(async () => {
  try {
    const fromAta = await getOrCreateAssociatedTokenAccount(
      connection,
      keypair,
      mint,
      keypair.publicKey,
    );

    const toAta = await getOrCreateAssociatedTokenAccount(
      connection,
      keypair,
      mint,
      to,
    );

    const transferTx = await transfer(
      connection,
      keypair,
      fromAta.address,
      toAta.address,
      keypair,
      1n * 1_000_000n,
    );

    console.log(`Transfer successful! Tx: ${transferTx}`);
  } catch (e) {
    console.error(`Oops, something went wrong: ${e}`);
  }
})();

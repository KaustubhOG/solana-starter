import wallet from "../turbin3-wallet.json";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  createGenericFile,
  createSignerFromKeypair,
  signerIdentity,
} from "@metaplex-foundation/umi";
import { irysUploader } from "@metaplex-foundation/umi-uploader-irys";

// Create a devnet connection
const umi = createUmi("https://api.devnet.solana.com");

let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));
const signer = createSignerFromKeypair(umi, keypair);

umi.use(irysUploader());
umi.use(signerIdentity(signer));

(async () => {
  try {
    // Your image URI from the previous step
    const image =
      " https://gateway.irys.xyz/6K1PU3JSn2RFWK8Zx9HnWqn6pkMPswqFLtdNp25RAejp";

    const metadata = {
      name: "Kaustubh NFT",
      symbol: "KNFT",
      description: "This is my first NFT on Solana from Turbin3!",
      image: image,
      attributes: [
        { trait_type: "Creator", value: "Kaustubh" },
        { trait_type: "Cohort", value: "Turbin3" },
      ],
      properties: {
        files: [
          {
            type: "image/png",
            uri: image,
          },
        ],
      },
      creators: [],
    };

    // Convert metadata to generic file and upload
    const metadataUri = await umi.uploader.uploadJson(metadata);

    console.log("Your metadata URI: ", metadataUri);
  } catch (error) {
    console.log("Oops.. Something went wrong", error);
  }
})();

import { createNft, fetchDigitalAsset, mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";
import { airdropIfRequired, getExplorerLink, getKeypairFromFile } from "@solana-developers/helpers";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { LAMPORTS_PER_SOL, Connection, clusterApiUrl } from "@solana/web3.js";
import {generateSigner, keypairIdentity, percentAmount} from "@metaplex-foundation/umi"

const connection = new Connection(clusterApiUrl("devnet")); //Creates a connection object to the Solana devnet cluster using the default RPC endpoint for "devnet".

const user = await getKeypairFromFile('D:\\Solana\\new-nft\\aenjsW23TbVeNaLBxfuWSFMzBDYPVTuoACGewJTZa9R.json') //loads a Solana wallet keypair (private/public keys) from a local file

await airdropIfRequired(connection, user.publicKey, 1 * LAMPORTS_PER_SOL, 0.5 * LAMPORTS_PER_SOL) //If balance of user's wallet is below the threshold (0.5 SOL), it requests an airdrop of 1 SOL from the devnet faucet to the user.publicKey.

console.log("Loaded user", user.publicKey.toBase58());

const umi = createUmi(connection.rpcEndpoint)
umi.use(mplTokenMetadata())

const umiUser = umi.eddsa.createKeypairFromSecretKey(user.secretKey)
umi.use(keypairIdentity(umiUser));

console.log("Set up umi instance for user")

const collectionMint = generateSigner(umi);
console.log("------------------------------------")
console.log("mint account:", collectionMint)
console.log("------------------------------------")

const transaction = await createNft(umi, {
    mint: collectionMint,
    name: "Alena Collection",
    symbol: "ALC",
    uri: "https://bafybeigxqolqv67nrtouimmpmfhgxwn4yh5t2yqxuq7dtshc7ktoknnh3m.ipfs.dweb.link?filename=metadata.json",
    sellerFeeBasisPoints: percentAmount(0),
    isCollection: true,
})
console.log("111", transaction)
await transaction.sendAndConfirm(umi, {
    confirm: { commitment: 'finalized' }
});

const createdCollectionNft = await fetchDigitalAsset(
    umi,
    collectionMint.publicKey
)

console.log(`Created collection! Address is ${getExplorerLink("address", createdCollectionNft.mint.publicKey)}`)


// npx esrun create-collection.ts
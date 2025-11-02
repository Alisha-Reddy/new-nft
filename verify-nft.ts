import { createNft, fetchAllDigitalAsset, fetchDigitalAsset, findMetadataPda, mplTokenMetadata, verifyCollection, verifyCollectionV1 } from "@metaplex-foundation/mpl-token-metadata";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { airdropIfRequired, getExplorerLink, getKeypairFromFile } from "@solana-developers/helpers";
import { clusterApiUrl, Connection, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import {generateSigner, keypairIdentity, percentAmount, publicKey} from "@metaplex-foundation/umi"

const connection = new Connection(clusterApiUrl("devnet"))
const user = await getKeypairFromFile('D:\\Solana\\new-nft\\aenjsW23TbVeNaLBxfuWSFMzBDYPVTuoACGewJTZa9R.json')

await airdropIfRequired(connection, user.publicKey, 1*LAMPORTS_PER_SOL, 0.5*LAMPORTS_PER_SOL)

const umi = createUmi(connection.rpcEndpoint)
umi.use(mplTokenMetadata())
const umiUser = umi.eddsa.createKeypairFromSecretKey(user.secretKey)
umi.use(keypairIdentity(umiUser))

const collectionAddress = publicKey("ACkMEH5reSbLNUWE7j24neqeYg3n3z9nowXa5v6fhwYb");
const nftAddress = publicKey("Ed2KaCfPWScGaxcGo6PmKWQcRjJkAFvp4w9iUq6RDPXV");

const transaction = await verifyCollectionV1(umi, {
    metadata: findMetadataPda(umi, {mint: nftAddress}),
    collectionMint: collectionAddress,
    authority: umi.identity
})

transaction.sendAndConfirm(umi, {confirm: {commitment: "finalized"}})
console.log(`NFT ${nftAddress} verified! See Explorer at ${getExplorerLink("address", nftAddress, "devnet")}`)
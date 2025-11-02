import { createNft, fetchAllDigitalAsset, fetchDigitalAsset, mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";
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
console.log(`Creating NFT...`)

const mint = generateSigner(umi);

const transaction = await createNft( umi, {
    mint,
    name: "Alena NFT",
    uri: "https://bafybeidrwaiuouokraelsfj3svdgbq7fsthqtmkofoytgc72xba6csnts4.ipfs.dweb.link?filename=nft-metadata.json",
    sellerFeeBasisPoints: percentAmount(0),
    collection: {
        key: collectionAddress,
        verified: false
    }
})

await transaction.sendAndConfirm(umi, {
    confirm: {commitment: "finalized"}
})

const createdNFT = await fetchDigitalAsset(umi, mint.publicKey)
console.log(`Created NFT! Address is ${getExplorerLink("address", createdNFT.mint.publicKey)}`)

// npx esrun create-nft.ts
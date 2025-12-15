const hre = require("hardhat");

async function main() {
    const [deployer, student] = await hre.ethers.getSigners();

    // Deploy contract with a default URI (can be blank)
    const GameCharacterCollection = await hre.ethers.getContractFactory("GameCharacterCollectionERC1155");
    const contract = await GameCharacterCollection.deploy("");
    await contract.waitForDeployment();
    console.log("GameCharacterCollectionERC1155 deployed to:", contract.target);

    // Set custom URIs for each character (use deployer as signer)
    const uris = [
        "ipfs://bafkreia4rlacff7irp3ulagox5l35vdk2enrab5rxcannqie4ywbii2jxe",
        "ipfs://bafkreihwf4uq2l33rpcajg47vcm4d74cajyjxlzamcn7tmqrrkililslym",
        "ipfs://bafkreidh5nkxaxw4b7kmbs57tl74azzs43qger2hokhg4hzlao2ihdtciy",
        "ipfs://bafkreico3asizphujgphuz25fybuca5dq3elkilk5dg3lxblqttlbmetvm",
        "ipfs://bafkreiesdmiffkjltq46yxawj4gvu72qijnshsp3ffp6s3ai6ecbdfewoy",
        "ipfs://bafkreihludpzfeo7owfed2pe7u4estrrzfdlszqmtm6fkjxp6mhot3ywve",
        "ipfs://bafkreicmzdlpbyreif6piq37pk232x2dwgt2t7rxuvkvdff3rfhgxgdxbu",
        "ipfs://bafkreihuvlsrl4366vn426m5nc3pxp3kxg6a4pws2bsgivnhk6wnl35tke",
        "ipfs://bafkreifviegbrgdbwdmfdyv7zndbcd5jd5ownsjmvek4z5vvqtkosv73ci",
        "ipfs://bafkreibd5zkeuoz65ezoadzoegssfsbf5yoa2difkjdrrpopm2gnlvs5oa"
    ];

    const admin = contract.connect(deployer);
    for (let i = 0; i < uris.length; i++) {
        const tx = await admin.setTokenURI(i + 1, uris[i]);
        await tx.wait();
    }

    // Batch mint 1 of each character to owner (use deployer.address, not contract.signer.address)
    const ids = Array.from({ length: 10 }, (_, i) => i + 1);
    const amounts = Array(10).fill(1);
    const mintTx = await admin.batchMint(deployer.address, ids, amounts, "0x");
    await mintTx.wait();

    // Batch transfer 2 characters to student (use real student address)
    const transferTx = await admin.batchTransfer(deployer.address, student.address, [1, 2], [1, 1], "0x");
    await transferTx.wait();

    console.log(`Minted and transferred characters. Owner: ${deployer.address}, Student: ${student.address}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
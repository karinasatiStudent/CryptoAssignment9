const hre = require("hardhat");

async function main() {
    const [deployer, student] = await hre.ethers.getSigners();

    const SoulboundVisitCard = await hre.ethers.getContractFactory("SoulboundVisitCardERC721");
    const contract = await SoulboundVisitCard.deploy();
    await contract.waitForDeployment();
    console.log("SoulboundVisitCardERC721 deployed to:", contract.target);

    const metadataURI = "ipfs://bafkreiempzfvcw24pmfuyoyc2gqotlkramabdzadlbwudepvgizzmvefj4";
    const studentAddress = student.address;

    const tx = await contract.connect(deployer).mintVisitCard(studentAddress, metadataURI);

    // Print the transaction response hash (works for ethers v5 and v6)
    console.log("tx hash (from response):", tx.hash ?? tx.transactionHash);

    const receipt = await tx.wait();

    // Robust final hash selection (works across provider/ethers versions)
    const finalHash = receipt.transactionHash ?? receipt.hash ?? tx.hash ?? tx.transactionHash;
    console.log("Transaction hash (final):", finalHash);

    // Helpful: print receipt to inspect available fields if needed
    // console.log("Full receipt:", receipt);

    console.log(`Minted visit card to ${studentAddress}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
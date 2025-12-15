const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GameCharacterCollectionERC1155", function () {
  let contract, owner, student, other;

  beforeEach(async function () {
    [owner, student, other] = await ethers.getSigners();
    const GameCharacterCollection = await ethers.getContractFactory("GameCharacterCollectionERC1155");
    contract = await GameCharacterCollection.deploy("");
      await contract.waitForDeployment();
  });

  it("should set custom URIs and return them", async function () {
    await contract.setTokenURI(1, "ipfs://character1");
    expect(await contract.uri(1)).to.equal("ipfs://character1");
    expect(await contract.uri(2)).to.equal(""); // default URI
  });

  it("should batch mint characters to owner", async function () {
    const ids = [1,2,3,4,5,6,7,8,9,10];
    const amounts = Array(10).fill(1);
    await contract.batchMint(owner.address, ids, amounts, "0x");
    for (let i = 0; i < ids.length; i++) {
      expect(await contract.balanceOf(owner.address, ids[i])).to.equal(1);
    }
  });

  it("should batch transfer characters to student", async function () {
    const ids = [1,2,3,4,5,6,7,8,9,10];
    const amounts = Array(10).fill(1);
    await contract.batchMint(owner.address, ids, amounts, "0x");

    // Approve contract to transfer on behalf of owner
    await contract.setApprovalForAll(owner.address, true);

    // Transfer 2 characters to student
    await contract.batchTransfer(owner.address, student.address, [1,2], [1,1], "0x");
    expect(await contract.balanceOf(student.address, 1)).to.equal(1);
    expect(await contract.balanceOf(student.address, 2)).to.equal(1);
  });
});
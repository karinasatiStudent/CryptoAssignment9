const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SoulboundVisitCardERC721", function () {
  let contract, owner, student, other;

  beforeEach(async function () {
    [owner, student, other] = await ethers.getSigners();
    const SoulboundVisitCard = await ethers.getContractFactory("SoulboundVisitCardERC721");
    contract = await SoulboundVisitCard.deploy();
      await contract.waitForDeployment();
  });

  it("should mint a soulbound visit card to a student", async function () {
    const metadataURI = "ipfs://testmetadata";
    await contract.mintVisitCard(student.address, metadataURI);
    expect(await contract.hasVisitCard(student.address)).to.be.true;
    expect(await contract.tokenURI(1)).to.equal(metadataURI);
    expect(await contract.ownerOf(1)).to.equal(student.address);
  });

  it("should not allow minting more than one card per student", async function () {
    const metadataURI = "ipfs://testmetadata";
    await contract.mintVisitCard(student.address, metadataURI);
    await expect(contract.mintVisitCard(student.address, metadataURI)).to.be.revertedWith("Student already has a visit card");
  });

  it("should block transfers and approvals", async function () {
    const metadataURI = "ipfs://testmetadata";
    await contract.mintVisitCard(student.address, metadataURI);

    // Try transfer
    await expect(
      contract.connect(student).transferFrom(student.address, other.address, 1)
    ).to.be.revertedWith("Soulbound: token is non-transferable");

    // Try approve
    await expect(
      contract.connect(student).approve(other.address, 1)
    ).to.be.revertedWith("Soulbound: approvals are disabled");

    // Try setApprovalForAll
    await expect(
      contract.connect(student).setApprovalForAll(other.address, true)
    ).to.be.revertedWith("Soulbound: approvals are disabled");
  });
});
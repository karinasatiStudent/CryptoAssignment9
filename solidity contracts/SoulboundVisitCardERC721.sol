// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SoulboundVisitCardERC721 is ERC721, Ownable {
    mapping(uint256 => string) private _tokenURIs;
    mapping(address => bool) public hasVisitCard;
    uint256 private _tokenIdCounter;

    constructor() ERC721("SoulboundVisitCard", "SVC") {}

    function mintVisitCard(address to, string memory uri) external onlyOwner {
        require(!hasVisitCard[to], "Student already has a visit card");
        _tokenIdCounter += 1;
        uint256 tokenId = _tokenIdCounter;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        hasVisitCard[to] = true;
    }

    function _setTokenURI(uint256 tokenId, string memory uri) internal {
        require(_exists(tokenId), "ERC721Metadata: URI set of nonexistent token");
        _tokenURIs[tokenId] = uri;
    }

    function tokenURI(uint256 tokenId) public view virtual override returns (string memory) {
        require(_exists(tokenId), "ERC721Metadata: URI query for nonexistent token");
        return _tokenURIs[tokenId];
    }

    // --- SOULBOUND LOGIC ---
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 tokenId,
        uint256 batchSize
    ) internal virtual override {
        // Allow minting (from == address(0)), but block all other transfers
        require(from == address(0), "Soulbound: token is non-transferable");
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }

    function approve(address to, uint256 tokenId) public virtual override {
        revert("Soulbound: approvals are disabled");
    }

    function setApprovalForAll(address operator, bool approved) public virtual override {
        revert("Soulbound: approvals are disabled");
    }
}
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SoulboundVisitCardERC721 is ERC721URIStorage, Ownable {
    mapping(address => bool) public hasVisitCard;
    uint256 private _tokenIdCounter;

    constructor() ERC721("SoulboundVisitCard", "SVC") Ownable(msg.sender) {}

    function mintVisitCard(address to, string memory uri) external onlyOwner {
        require(!hasVisitCard[to], "Student already has a visit card");
        _tokenIdCounter += 1;
        uint256 tokenId = _tokenIdCounter;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        hasVisitCard[to] = true;
    }

    // --- SOULBOUND LOGIC ---
    // Block any transfer (allow minting from == address(0) and burning to == address(0))
    function _update(address to, uint256 tokenId, address auth) internal virtual override(ERC721) returns (address) {
        address from = _ownerOf(tokenId);
        // allow mint (from == 0) and burn (to == 0), disallow transfers where both are non-zero
        require(from == address(0) || to == address(0), "Soulbound: token is non-transferable");
        return super._update(to, tokenId, auth);
    }

    // Disable approvals explicitly — use unnamed parameters to silence "unused parameter" warnings
    function approve(address, uint256) public virtual override(ERC721, IERC721) {
        revert("Soulbound: approvals are disabled");
    }

    function setApprovalForAll(address, bool) public virtual override(ERC721, IERC721) {
        revert("Soulbound: approvals are disabled");
    }
}
// SPDX-License-Identifier: MIT
// OpenZeppelin Contracts (last updated v5.4.0) (token/ERC1155/ERC1155.sol)

pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GameCharacterCollectionERC1155 is ERC1155, Ownable {
    // Mapping for custom URIs per token ID
    mapping(uint256 => string) private _customURIs;

    // Track which token IDs exist (for reference)
    uint256[] public characterIds;

    constructor(string memory defaultUri) ERC1155(defaultUri) Ownable(msg.sender) {}

    /**
     * @dev Set custom URI for a token ID (admin only).
     */
    function setTokenURI(uint256 tokenId, string memory uri_) external onlyOwner {
        _customURIs[tokenId] = uri_;
        emit URI(uri_, tokenId); // Emit event for marketplace compatibility
    }

    /**
     * @dev Override uri function to return custom URI per token ID if set.
     */
    function uri(uint256 tokenId) public view override returns (string memory) {
        if (bytes(_customURIs[tokenId]).length > 0) {
            return _customURIs[tokenId];
        }
        return super.uri(tokenId);
    }

    /**
     * @dev Batch mint game character NFTs to an address.
     */
    function batchMint(address to, uint256[] memory ids, uint256[] memory amounts, bytes memory data) external onlyOwner {
        _mintBatch(to, ids, amounts, data);
        for (uint256 i = 0; i < ids.length; i++) {
            characterIds.push(ids[i]);
        }
    }

    /**
     * @dev Batch transfer NFTs from owner to another address.
     */
    function batchTransfer(address from, address to, uint256[] memory ids, uint256[] memory amounts, bytes memory data) external onlyOwner {
        safeBatchTransferFrom(from, to, ids, amounts, data);
    }
}
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract FileVerification {  // <--- This MUST match your script
    mapping(string => bool) private verifiedFiles;
    
    function verifyFile(string memory hash) public {
        verifiedFiles[hash] = true;
    }
}
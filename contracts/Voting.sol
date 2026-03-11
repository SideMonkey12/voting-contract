// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

//Author: @rijal
contract Voting {
    struct candidate {
        string nameCandidate;
        uint voteCount;
    }

    mapping (address => bool) private hasVoted;
    mapping (string => bool) private candidateExists;

    address private owner;

    candidate[] public candidates;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner {
        require(msg.sender == owner, "Only owner can add candidates");
        _;
    }

    event Candidate(string indexed nameCandidate);

    /**
     * Adding candidates who can only be accessed by the contract owner
     * param{String}: name candidate
     * return{array}: candidate names and vote counts
     */
    function Add_Candidate(string[] memory _newCandidate)  public onlyOwner {
        for (uint i = 0; i < _newCandidate.length; i++) {    
            require(!candidateExists[_newCandidate[i]], "Candidate already exists");

            candidates.push(candidate({
                nameCandidate: _newCandidate[i],
                voteCount: 0
            }));

            candidateExists[_newCandidate[i]] = true;
            emit Candidate(_newCandidate[i]);
        }

    }

    /**
     * Performing insert/voting based on the data index from the array
     * param{uint}: index data dalam array
     * return{uint}: number of votes 
     */
    function VoteCandidate(uint _vote) public {
        require(!hasVoted[msg.sender], "You have already voted");
        require(_vote < candidates.length, "Candidate does not exist");

        hasVoted[msg.sender] = true;
        candidates[_vote].voteCount += 1;
    }

    /**
     * Searching for the winning candidate
     * param{string}: name candidate from array
     * return{string}: pemenang suara terbanyak
     */
    function WinningCandidate()  public view returns (string memory _winner) {
        _winner = "";

        require(candidates.length > 0, "No candidates available");

        bool vote = false;
        uint highestVote = 0;

        for (uint v = 0; v < candidates.length; v++) {
            if (candidates[v].voteCount > highestVote) {
                highestVote = candidates[v].voteCount;
                vote = true;
            }
        }

        require(vote, "No vote casted");

        for (uint i = 0; i < candidates.length; i++) {
            if (candidates[i].voteCount == highestVote) {
                if (bytes(_winner).length > 0) {
                    _winner = string(abi.encodePacked(_winner, ", ", candidates[i].nameCandidate));
                } else {
                    _winner = candidates[i].nameCandidate;
                }
            }
        }

        return _winner;
    }
}
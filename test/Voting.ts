import { expect } from "chai";
import hre, { ignition } from "hardhat";
import VotingModule from "../ignition/modules/Voting";

describe("Voting Contract", function () {
  describe("Add Candidate", function () {
    it("Only owner should add candidates", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, otherAccount] = await hre.ethers.getSigners();

      await expect(
        voting.connect(otherAccount).Add_Candidate(["Probowo"]),
      ).to.be.revertedWith("Only owner can add candidates");
    });

    it("Owner contract should add candidates", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, otherAccount] = await hre.ethers.getSigners();
      const result = await voting.connect(owner).Add_Candidate(["Jokowi"]);

      expect(result).to.emit(voting, "candidate").withArgs("Jokowi");
    });

    it("Should revert if candidate already exist", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, otherAccount] = await hre.ethers.getSigners();

      await voting.connect(owner).Add_Candidate(["Jokowi"]);
      await expect(
        voting.connect(owner).Add_Candidate(["Jokowi"]),
      ).to.be.revertedWith("Candidate already exists");
    });
  });

  describe("Vote Candidate", function () {
    it("Should revert if other account already votes", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, otherAccount] = await hre.ethers.getSigners();

      await voting.connect(owner).Add_Candidate(["Jokowi"]);
      await voting.connect(otherAccount).VoteCandidate(0);
      await expect(
        voting.connect(otherAccount).VoteCandidate(0),
      ).to.be.revertedWith("You have already voted");
    });

    it("Should revert if candidate doesn't exist", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, otherAccount] = await hre.ethers.getSigners();

      await voting.connect(owner).Add_Candidate(["Jokowi"]);
      await expect(
        voting.connect(otherAccount).VoteCandidate(2),
      ).to.be.revertedWith("Candidate does not exist");
    });

    it("Other account must can vote", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, otherAccount] = await hre.ethers.getSigners();

      await voting.connect(owner).Add_Candidate(["Jokowi"]);
      const result = await voting.connect(otherAccount).VoteCandidate(0);
      expect(result).to.be.not.be.reverted;
    });
  });

  describe("Winning Candiddate", function () {
    it("Should revert if candidate doesn't exist", async function () {
      const voting = await hre.ethers.deployContract("Voting");

      await expect(voting.WinningCandidate()).to.be.revertedWith(
        "No candidates available",
      );
    });

    it("Should revert if no votes been casted", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, otherAccount] = await hre.ethers.getSigners();

      await voting.connect(owner).Add_Candidate(["Jokowi", "Prabowo"]);
      await expect(voting.WinningCandidate()).to.be.revertedWith(
        "No vote casted",
      );
    });

    it("Must display two correct winners in the event of a tie", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, account1, account2] = await hre.ethers.getSigners();

      await voting.connect(owner).Add_Candidate(["Jokowi", "Prabowo"]);
      await voting.connect(account1).VoteCandidate(0);
      await voting.connect(account2).VoteCandidate(1);
      const result = await voting.WinningCandidate();

      expect(result).to.equal("Jokowi, Prabowo");
    });

    it("Must display true winners", async function () {
      const voting = await hre.ethers.deployContract("Voting");
      const [owner, account1, account2] = await hre.ethers.getSigners();

      await voting.connect(owner).Add_Candidate(["Jokowi", "Prabowo"]);
      await voting.connect(account1).VoteCandidate(1);
      await voting.connect(account2).VoteCandidate(1);
      const result = await voting.WinningCandidate();

      expect(result).to.equal("Prabowo");
    });
  });

  describe("Deploy in localhost", function () {
    it("Must ensure that candidates are successfully added during deployment", async function () {
      const { voters } = await ignition.deploy(VotingModule);
      const result = await voters.WinningCandidate();

      expect(result).to.equal("Jokowi");
    });
  });
});

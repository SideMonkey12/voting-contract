import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("Voting", (m) => {
  const voters = m.contract("Voting", []);
  const candidate = ["Jokowi", "Prabowo", "Gibran"];

  m.call(voters, "Add_Candidate", [["Jokowi", "Prabowo", "Gibran"]]);
  m.call(voters, "VoteCandidate", [0]);
  m.call(voters, "WinningCandidate", []);

  return { voters };
});

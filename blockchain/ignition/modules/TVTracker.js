import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("TVTrackerModule", (m) => {
  const tvTracker = m.contract("TVTracker");
  return { tvTracker };
});
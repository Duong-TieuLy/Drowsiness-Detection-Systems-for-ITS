// ./ignition/modules/TrafficControlModule.js
const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("TrafficControlModule", (m) => {
  // Không có constructor parameters, chỉ cần deploy
  const trafficControl = m.contract("TrafficControl");

  return { trafficControl };
});

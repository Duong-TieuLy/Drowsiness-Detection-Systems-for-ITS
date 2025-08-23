async function main() {
  const TrafficControl = await ethers.getContractFactory("TrafficControl");
  const contract = await TrafficControl.deploy();

  await contract.waitForDeployment(); // ✅ thay cho .deployed()

  console.log("✅ TrafficControl deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

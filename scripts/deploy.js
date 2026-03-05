const hre = require("hardhat");

async function main() {

  const Token = await hre.ethers.getContractFactory("GovernanceToken");
  const token = await Token.deploy();

  await token.deployed();

  console.log("Token deployed to:", token.address);

  const Treasury = await hre.ethers.getContractFactory("Treasury");
  const treasury = await Treasury.deploy();

  await treasury.deployed();

  console.log("Treasury deployed to:", treasury.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
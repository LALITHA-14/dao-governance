const { expect } = require("chai");

describe("DAO Governance", function () {

  it("Should deploy token and governor", async function () {

    const Token = await ethers.getContractFactory("GovernanceToken");
    const token = await Token.deploy();

    const Governor = await ethers.getContractFactory("DAOGovernor");
    const governor = await Governor.deploy(await token.getAddress());

    expect(await token.getAddress()).to.not.equal(null);
    expect(await governor.getAddress()).to.not.equal(null);

  });

});
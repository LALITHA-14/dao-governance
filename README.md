# DAO Governance System

## Overview
This project implements a **Decentralized Autonomous Organization (DAO) Governance System** using Solidity and the Hardhat development framework. The DAO allows token holders to create proposals, vote on them using token-weighted voting, and execute approved proposals through a timelock-controlled execution mechanism.

The system demonstrates a real-world governance model used in many Web3 protocols where community members collectively decide on protocol upgrades or treasury management.

This implementation leverages **OpenZeppelin’s governance modules** to ensure security, reliability, and industry-standard governance functionality.

---

# Architecture

The DAO consists of four main smart contracts:

### 1. Governance Token (GOVToken)

ERC20 based token that provides voting power.

Features:
- ERC20 standard token
- Vote delegation
- Historical vote tracking
- Snapshot-based governance voting

Implemented using:

- ERC20
- ERC20Permit
- ERC20Votes

---

### 2. DAOGovernor

The central governance contract responsible for:

- Proposal creation
- Voting management
- Quorum verification
- Proposal state transitions
- Timelock execution

It uses OpenZeppelin modules:

- Governor
- GovernorSettings
- GovernorCountingSimple
- GovernorVotes
- GovernorVotesQuorumFraction
- GovernorTimelockControl

---

### 3. DAOTimelock

The timelock contract ensures proposals cannot be executed immediately after voting.

Purpose:

- Introduces a mandatory delay
- Protects against malicious governance proposals
- Allows community review before execution

Implemented using:

TimelockController from OpenZeppelin.

---

### 4. Treasury Contract

A simple treasury that holds ETH and can only release funds if a governance proposal is successfully executed.

Functions:

- Deposit ETH
- Withdraw funds
- Check treasury balance

Only the DAO (via timelock) can control treasury withdrawals.

---

# Governance Flow

The governance lifecycle follows these steps:

1. Proposal Creation
2. Voting Period
3. Vote Counting
4. Proposal Queuing
5. Timelock Delay
6. Execution

Process:

```
Token Holder → Create Proposal  
DAO Members → Vote  
Governor → Verify quorum  
Timelock → Queue proposal  
Timelock Delay → Execute proposal  
Treasury → Perform action
```

---

# Off-Chain Voting (Conceptual)

This project includes a **conceptual off-chain voting integration** inspired by systems like Snapshot.

A special function:

```
submitOffchainVoteResult(proposalId, passed)
```

simulates bringing off-chain voting results on-chain.

This demonstrates how:

- Snapshot voting
- Off-chain governance
- On-chain execution

can work together in hybrid governance models.

---

# Project Structure

```
dao-governance
│
├── contracts
│   ├── GovernanceToken.sol
│   ├── DAOGovernor.sol
│   ├── DAOTimelock.sol
│   └── Treasury.sol
│
├── scripts
│   └── deploy.js
│
├── test
│
├── hardhat.config.js
├── package.json
└── README.md
```

---

# Installation

Clone the repository:

```
git clone https://github.com/YOUR_USERNAME/dao-governance.git
cd dao-governance
```

Install dependencies:

```
npm install
```

---

# Compile Contracts

```
npx hardhat compile
```

---

# Run Local Blockchain

```
npx hardhat node
```

---

# Deploy Contracts

Open a new terminal and run:

```
npx hardhat run scripts/deploy.js --network localhost
```

Example output:

```
Token deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
Treasury deployed to: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

---

# Interaction Example

Token holders can:

### Create Proposal

A proposal includes:

- target contract
- function call
- ETH value
- description

### Vote

Votes supported:

- For
- Against
- Abstain

Voting power is determined by delegated token balance.

### Execute Proposal

After:

- voting passes
- quorum reached
- timelock delay finished

The proposal can be executed automatically.

---

# Security Considerations

Several security practices were followed:

- Use of OpenZeppelin audited contracts
- Timelock execution delay
- Access control restrictions
- Snapshot-based voting
- Safe external calls
- Event logging for transparency

These measures reduce risks like:

- governance attacks
- malicious proposal execution
- unauthorized treasury access

---

# Events

The system emits important events for transparency:

- ProposalCreated
- VoteCast
- ProposalQueued
- ProposalExecuted
- OffchainVoteResultSubmitted

These events allow off-chain services to monitor DAO governance activity.

---

# Testing

Tests verify:

- token delegation
- proposal creation
- voting process
- quorum validation
- proposal queuing
- execution through timelock

Run tests with:

```
npx hardhat test
```

---

# Environment Variables

Create `.env` file based on `.env.example`.

Example:

```
PRIVATE_KEY=your_private_key
RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
```

---

# Docker Setup

The project supports containerized execution using Docker.

Start environment:

```
docker-compose up --build
```

This will:

- build contracts
- start local blockchain
- run tests

---

# Technologies Used

- Solidity
- Hardhat
- OpenZeppelin Contracts
- Ethers.js
- Docker

---

# Conclusion

This project demonstrates the core mechanics behind modern DAO governance systems including proposal management, token-weighted voting, timelock execution, and hybrid off-chain governance concepts.

The system is modular, secure, and extensible, making it a strong foundation for building real-world decentralized governance protocols.

---
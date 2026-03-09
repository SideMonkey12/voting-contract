# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a Hardhat Ignition module that deploys that contract.

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat ignition deploy ./ignition/modules/Lock.ts
```

## Create Project

initialize a Node.js project

```node
npm init -y
```

Then you need to install Hardhat

```node
npm install --save-dev hardhat@hh2
```

```node
npx hardhat init
```

or

```node
npx hardhat --init
```

## Compile Contract

```node
npx hardhat compile
```

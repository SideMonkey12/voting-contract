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

## Deploy to tesnet Sepolia

Buka hardhat.config.ts tambahkan api key dari ethercan

```js
const config: HardhatUserConfig = {
  solidity: "0.8.28",
  etherscan: {
    apiKey: "87QPXTBIIJ37EQ5CMP44YG3FWH58M4TDMY",
  },
};
```

note : kamu bisa mendapatkan api key etherscan dengan membuat akun di etherscan.

Buka hardhat.config.ts tambahkan api key dari Alchemy dan Private Key wallet Metamask

```js
// Go to https://alchemy.com, sign up, create a new App in
// its dashboard, and set the Hardhat configuration variable
// ALCHEMY_API_KEY to the key
const ALCHEMY_API_KEY = vars.get("ALCHEMY_API_KEY");

// Replace this private key with your Sepolia test account private key
// To export your private key from Coinbase Wallet, go to
// Settings > Developer Settings > Show private key
// To export your private key from Metamask, open Metamask and
// go to Account Details > Export Private Key
// Beware: NEVER put real Ether into testing accounts
const SEPOLIA_PRIVATE_KEY = vars.get("SEPOLIA_PRIVATE_KEY");

export default {
  // ...rest of your config...
  solidity: "0.8.28",
  etherscan: {
    apiKey: "87QPXTBIIJ37EQ5CMP44YG3FWH58M4TDMY",
  },
  networks: {
    sepolia: {
      url: `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`,
      accounts: [SEPOLIA_PRIVATE_KEY],
    },
  },
};
```

Daftarkan isi kunci ke dalam sistem Hardhat melalui terminal.

```js
npx hardhat vars set ALCHEMY_API_KEY

(Then enter the code when prompted)
√ Enter value: · *********************
```

note : Buka https://alchemy.com, daftar, buat Aplikasi baru di
dasbornya, dan atur variabel konfigurasi Hardhat
ALCHEMY_API_KEY ke kunci

```js
npx hardhat vars set SEPOLIA_PRIVATE_KEY

(Then enter the code when prompted)
√ Enter value: · *********************
```

note : Buka Metamask dan masuk ke Account Details > Export Private Key

Anda sekarang dapat menjalankan penyebaran menggunakan jaringan Sepolia yang baru ditambahkan:

```js
npx hardhat ignition deploy ignition/modules/Voting.ts --network sepolia --verify
```

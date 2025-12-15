To run contract locally pleawe use next steps:
npm init -y 
npx hardhat --init 
npm install --save-dev hardhat
npm install @openzeppelin/contracts
npx hardhat compile
npx hardhat node
npx hardhat run scripts/deploy.js --network localhost
npx hardhat run scripts/deploygame.js --network localhost
npx hardhat test
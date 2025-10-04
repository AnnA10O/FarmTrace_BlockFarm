Fabric integration setup

1) Bring up Fabric via Docker (using fabric-samples)
- Install Fabric binaries and samples
  - curl -sSL https://bit.ly/2ysbOFE | bash -s -- 2.5.0 1.5.6
  - export PATH=$HOME/fabric-samples/bin:$PATH
- Start test network and create channel
  - cd ~/fabric-samples/test-network
  - ./network.sh up createChannel -c farmtracechannel -ca
- Deploy chaincode from this repo
  - ./network.sh deployCC -c farmtracechannel -ccn farmtrace -ccl javascript -ccp /home/bhargav/projects/SIH_Final/backend/fabric-network/chaincode/farmtrace

2) Create application wallet identity (Org1)
- cd ~/fabric-samples/test-network
- ./organizations/fabric-ca/registerEnroll.sh (ensure admin and app user enrolled)
- Copy connection profile to your project and set envs

3) Backend environment variables (example)
- FABRIC_CONNECTION_PROFILE=/absolute/path/to/connection-org1.json
- FABRIC_WALLET_PATH=/absolute/path/to/wallet
- FABRIC_USER=appUser
- FABRIC_CHANNEL=farmtracechannel
- FABRIC_CONTRACT=farmtrace
- FABRIC_DISCOVERY_AS_LOCALHOST=true

4) Run backend connected to Fabric
- export above envs or create .env file
- npm run dev

Notes
- Replace mock endpoints to use Fabric by calling fabricService.invokeTransaction/queryTransaction


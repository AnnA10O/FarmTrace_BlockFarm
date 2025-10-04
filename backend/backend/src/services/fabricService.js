const path = require('path');
const fs = require('fs');
const { Gateway, Wallets } = require('fabric-network');

class FabricService {
    constructor() {
        this.gateway = null;
        this.network = null;
        this.contractCache = new Map();
    }

    async getGateway() {
        if (this.gateway) {
            return this.gateway;
        }

        const ccpPath = process.env.FABRIC_CONNECTION_PROFILE;
        const walletPath = process.env.FABRIC_WALLET_PATH || path.join(process.cwd(), 'wallet');
        const identityLabel = process.env.FABRIC_USER || 'appUser';

        if (!ccpPath || !fs.existsSync(ccpPath)) {
            throw new Error('FABRIC_CONNECTION_PROFILE not set or file does not exist: ' + ccpPath);
        }

        const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));
        const wallet = await Wallets.newFileSystemWallet(walletPath);
        const identity = await wallet.get(identityLabel);
        if (!identity) {
            throw new Error('Identity not found in wallet for label: ' + identityLabel);
        }

        const gateway = new Gateway();
        await gateway.connect(ccp, {
            wallet,
            identity: identityLabel,
            discovery: { enabled: true, asLocalhost: !!process.env.FABRIC_DISCOVERY_AS_LOCALHOST }
        });

        this.gateway = gateway;
        return gateway;
    }

    async getContract(contractName) {
        const channelName = process.env.FABRIC_CHANNEL || 'farmtracechannel';
        const chaincodeName = process.env.FABRIC_CONTRACT || contractName;

        const cacheKey = channelName + ':' + chaincodeName;
        if (this.contractCache.has(cacheKey)) {
            return this.contractCache.get(cacheKey);
        }

        const gateway = await this.getGateway();
        const network = await gateway.getNetwork(channelName);
        const contract = network.getContract(chaincodeName);

        this.network = network;
        this.contractCache.set(cacheKey, contract);
        return contract;
    }

    async invokeTransaction(contractName, transactionName, ...args) {
        const contract = await this.getContract(contractName);
        const result = await contract.submitTransaction(transactionName, ...args);
        return result && result.length ? result.toString() : '';
    }

    async queryTransaction(contractName, transactionName, ...args) {
        const contract = await this.getContract(contractName);
        const result = await contract.evaluateTransaction(transactionName, ...args);
        return result && result.length ? result.toString() : '';
    }
}

module.exports = new FabricService();

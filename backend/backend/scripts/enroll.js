const fs = require('fs');
const path = require('path');
const { Wallets } = require('fabric-network');
const FabricCAServices = require('fabric-ca-client');

async function main() {
  try {
    const ccpPath = process.env.FABRIC_CONNECTION_PROFILE;
    const walletPath = process.env.FABRIC_WALLET_PATH || path.join(process.cwd(), 'wallet');
    const orgMspId = process.env.FABRIC_MSPID || 'Org1MSP';
    const caName = process.env.FABRIC_CA_NAME || 'ca.org1.example.com';
    const adminUserId = process.env.FABRIC_CA_ADMIN_USER || 'admin';
    const adminUserPass = process.env.FABRIC_CA_ADMIN_PASS || 'adminpw';
    const appUserId = process.env.FABRIC_USER || 'appUser';

    if (!ccpPath || !fs.existsSync(ccpPath)) {
      throw new Error('FABRIC_CONNECTION_PROFILE not set or file not found');
    }
    const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));

    const caInfo = ccp.certificateAuthorities && ccp.certificateAuthorities[caName];
    if (!caInfo) {
      throw new Error('CA not found in connection profile: ' + caName);
    }
    const caTLSCACerts = caInfo.tlsCACerts.pem;
    const ca = new FabricCAServices(caInfo.url, { trustedRoots: caTLSCACerts, verify: false }, caInfo.caName);

    const wallet = await Wallets.newFileSystemWallet(walletPath);
    console.log('Wallet path:', walletPath);

    // Enroll admin
    const adminIdentity = await wallet.get(adminUserId);
    if (!adminIdentity) {
      const enrollment = await ca.enroll({ enrollmentID: adminUserId, enrollmentSecret: adminUserPass });
      await wallet.put(adminUserId, {
        credentials: {
          certificate: enrollment.certificate,
          privateKey: enrollment.key.toBytes(),
        },
        mspId: orgMspId,
        type: 'X.509',
      });
      console.log('Enrolled admin:', adminUserId);
    } else {
      console.log('Admin already enrolled');
    }

    // Register + enroll app user if not exists
    const userIdentity = await wallet.get(appUserId);
    if (!userIdentity) {
      const provider = wallet.getProviderRegistry().getProvider(adminIdentity.type);
      const adminUser = await provider.getUserContext(adminIdentity, adminUserId);
      const secret = await ca.register({ affiliation: 'org1.department1', enrollmentID: appUserId, role: 'client' }, adminUser);
      const enrollment = await ca.enroll({ enrollmentID: appUserId, enrollmentSecret: secret });
      await wallet.put(appUserId, {
        credentials: {
          certificate: enrollment.certificate,
          privateKey: enrollment.key.toBytes(),
        },
        mspId: orgMspId,
        type: 'X.509',
      });
      console.log('Registered and enrolled app user:', appUserId);
    } else {
      console.log('App user already exists in wallet');
    }
  } catch (err) {
    console.error('Enroll script error:', err.message);
    process.exit(1);
  }
}

main();



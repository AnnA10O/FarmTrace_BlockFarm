
// --- FARMER ---
export function saveFarmerData(farmer) {
  const existing = JSON.parse(localStorage.getItem("farmers")) || [];
  const userExists = existing.find(
    f => f.farmName === farmer.farmName && f.mobileNumber === farmer.mobileNumber
  );
  if (userExists) return { error: "Farmer already exists" };

  const fakeQR = "FT-FARMER-QR-" + Date.now();
  const farmerWithQR = { id: Date.now().toString(), ...farmer, qrCode: fakeQR };
  existing.push(farmerWithQR);
  localStorage.setItem("farmers", JSON.stringify(existing));
  return farmerWithQR;
}

export function getAllFarmers() {
  return JSON.parse(localStorage.getItem("farmers")) || [];
}

export function getFarmerData(farmName = null) {
  const all = getAllFarmers();
  if (!all || all.length === 0) return null;
  if (farmName) return all.find(f => f.farmName === farmName) || null;
  return all[0] || null; // fallback: return first farmer
}

export function validateFarmerLogin({ farmName, mobileNumber }) {
  const existing = getAllFarmers();
  return existing.find(
    f => f.farmName === farmName && f.mobileNumber === mobileNumber
  ) || null;
}

// --- DISTRIBUTOR ---
export function saveDistributorData(distributor) {
  const existing = JSON.parse(localStorage.getItem("distributors")) || [];
  const userExists = existing.find(
    d => d.distributorName === distributor.distributorName && d.mobileNumber === distributor.mobileNumber
  );
  if (userExists) return { error: "Distributor already exists" };

  const fakeQR = "FT-DIST-QR-" + Date.now();
  const distWithQR = { id: Date.now().toString(), ...distributor, qrCode: fakeQR };
  existing.push(distWithQR);
  localStorage.setItem("distributors", JSON.stringify(existing));
  return distWithQR;
}

export function getAllDistributors() {
  return JSON.parse(localStorage.getItem("distributors")) || [];
}

export function validateDistributorLogin({ distributorName, mobileNumber }) {
  const existing = getAllDistributors();
  return existing.find(
    d => d.distributorName === distributorName && d.mobileNumber === mobileNumber
  ) || null;
}

// --- RETAILER ---
export function saveRetailerData(retailer) {
  const existing = JSON.parse(localStorage.getItem("retailers")) || [];
  const userExists = existing.find(
    r => r.name === retailer.name && r.mobileNumber === retailer.mobileNumber
  );
  if (userExists) return { error: "Retailer already exists" };

  const fakeQR = "FT-RETAILER-QR-" + Date.now();
  const retWithQR = { id: Date.now().toString(), ...retailer, qrCode: fakeQR };
  existing.push(retWithQR);
  localStorage.setItem("retailers", JSON.stringify(existing));
  return retWithQR;
}

export function getAllRetailers() {
  return JSON.parse(localStorage.getItem("retailers")) || [];
}

export function validateRetailerLogin({ name, mobileNumber }) {
  const existing = getAllRetailers();
  return existing.find(
    r => r.name === name && r.mobileNumber === mobileNumber
  ) || null;
}

// --- RETAILER ENTRIES ---
export function saveRetailerEntry(entry) {
  const existing = JSON.parse(localStorage.getItem("retailerEntries")) || [];
  existing.push({ id: Date.now().toString(), ...entry });
  localStorage.setItem("retailerEntries", JSON.stringify(existing));
  return existing;
}

export function getRetailerEntries() {
  return JSON.parse(localStorage.getItem("retailerEntries")) || [];
}

// --- DISTRIBUTOR BATCHES ---
export function saveDistributorBatch(batch) {
  const existing = JSON.parse(localStorage.getItem("distributorBatches")) || [];
  const batchWithId = { id: Date.now().toString(), ...batch };
  existing.push(batchWithId);
  localStorage.setItem("distributorBatches", JSON.stringify(existing));
  return batchWithId;
}

export function getDistributorBatches() {
  return JSON.parse(localStorage.getItem("distributorBatches")) || [];
}

// --- ADMIN ---
export function getAllData() {
  return {
    farmers: getAllFarmers(),
    distributors: getAllDistributors(),
    retailers: getAllRetailers(),
    distributorBatches: getDistributorBatches(),
    retailerEntries: getRetailerEntries(),
  };
}

// Optional: reset all localStorage data
export function clearAllData() {
  localStorage.clear();
}
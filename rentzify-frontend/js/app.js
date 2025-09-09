let api, contract, signer;
let allSignatories = [];

// Paste your deployed contract address & ABI here
const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS_HERE";
const CONTRACT_ABI = {/* Paste your ABI here */};

// Connect Talisman wallet
async function connectWallet() {
    if (!window.injectedWeb3 || !window.injectedWeb3.talisman) {
        alert("Please install Talisman Wallet or enable it in your browser.");
        return;
    }

    const { web3Enable, web3Accounts, web3FromAddress } = window.injectedWeb3.talisman;
    await web3Enable("Rent Escrow DApp");
    const accounts = await web3Accounts();
    if (accounts.length === 0) {
        alert("No accounts found in Talisman Wallet.");
        return;
    }

    signer = await web3FromAddress(accounts[0].address);
    document.getElementById("account").innerText = `Connected: ${accounts[0].address}`;

    // Connect to Rococo testnet node
    api = await polkadotApi.ApiPromise.create({
        provider: new polkadotApi.WsProvider("wss://rococo-rpc.polkadot.io")
    });

    // Attach contract
    contract = new polkadotApi.ContractPromise(api, CONTRACT_ABI, CONTRACT_ADDRESS);
}

// Pay deposit
async function payDeposit() {
    const value = parseInt(document.getElementById("depositAmount").value);
    if (!value || value <= 0) {
        alert("Enter a valid deposit amount");
        return;
    }
    const tx = contract.tx.payDeposit({ value, gasLimit: -1 });
    await tx.signAndSend(signer.signer, ({ status, events }) => {
        if (status.isInBlock || status.isFinalized) {
            document.getElementById("output").innerText = JSON.stringify(events.map(e => e.toHuman()), null, 2);
            updateStatus();
        }
    });
}

// Approve release
async function approve() {
    const tx = contract.tx.approve({ gasLimit: -1 });
    await tx.signAndSend(signer.signer, ({ status, events }) => {
        if (status.isInBlock || status.isFinalized) {
            document.getElementById("output").innerText = JSON.stringify(events.map(e => e.toHuman()), null, 2);
            updateStatus();
        }
    });
}

// Raise dispute
async function raiseDispute() {
    const tx = contract.tx.raiseDispute({ gasLimit: -1 });
    await tx.signAndSend(signer.signer, ({ status, events }) => {
        if (status.isInBlock || status.isFinalized) {
            document.getElementById("output").innerText = JSON.stringify(events.map(e => e.toHuman()), null, 2);
            updateStatus();
        }
    });
}

// Auto release deposit
async function autoRelease() {
    const tx = contract.tx.autoRelease({ gasLimit: -1 });
    await tx.signAndSend(signer.signer, ({ status, events }) => {
        if (status.isInBlock || status.isFinalized) {
            document.getElementById("output").innerText = JSON.stringify(events.map(e => e.toHuman()), null, 2);
            updateStatus();
        }
    });
}

// Set Signatories locally (update UI)
function setSignatories() {
    allSignatories = [
        document.getElementById("renterSign1").value,
        document.getElementById("renterSign2").value,
        document.getElementById("renterSign3").value,
        document.getElementById("landlordSign1").value,
        document.getElementById("landlordSign2").value,
        document.getElementById("landlordSign3").value
    ];
    alert("Signatories set locally. They will be used for approval UI updates.");
}

// Set tenancy start/end locally
function setTenancy() {
    const start = new Date(document.getElementById("tenancyStart").value).getTime();
    const end = new Date(document.getElementById("tenancyEnd").value).getTime();
    if (isNaN(start) || isNaN(end) || end <= start) {
        alert("Enter valid tenancy dates");
        return;
    }
    alert(`Tenancy set locally: ${new Date(start).toLocaleString()} -> ${new Date(end).toLocaleString()}`);
}

// Update contract status and UI
async function updateStatus() {
    if (!contract || !signer) return;
    const { output } = await contract.query.getStatus(signer.address, { gasLimit: -1 });
    if (output) {
        const [deposit, locked, approvalsCount, dispute] = output.toHuman();
        document.getElementById("deposit").innerText = deposit;
        document.getElementById("locked").innerText = locked;
        document.getElementById("approvals").innerText = approvalsCount;
        document.getElementById("dispute").innerText = dispute;

        const table = document.getElementById("signatoriesTable");
        table.innerHTML = '';
        for (let sig of allSignatories) {
            const { output: approved } = await contract.query.approvals(signer.address, { gasLimit: -1 }, sig);
            const row = document.createElement("tr");
            const addrCell = document.createElement("td");
            const statusCell = document.createElement("td");
            addrCell.innerText = sig;
            statusCell.innerText = approved?.toHuman() ? "Yes" : "No";
            row.appendChild(addrCell);
            row.appendChild(statusCell);
            table.appendChild(row);
        }
    }
}

// Bind connect button
document.getElementById("connect").onclick = connectWallet;

# rentzify

# Rentzify – Decentralized Rent Escrow (ink! Smart Contract)

## 📌 Overview
Rentzify is a decentralized rent deposit escrow system built using **ink! smart contracts** on the Polkadot/Substrate ecosystem.  
It enables renters and landlords to manage rental deposits transparently with **multisig approval** and **DAO-based dispute resolution**.

## ✨ Features
- 🔒 **Secure Deposit Escrow** — funds locked until tenancy ends or approvals are reached  
- 👥 **4-of-6 Multisig Release** — 3 renter nominees + 3 landlord nominees, with 4 approvals required  
- ⏳ **Auto-Release** — deposit automatically released after tenancy end if no disputes  
- ⚖️ **Dispute Mechanism** — renter or landlord can block auto-release until DAO resolves  
- 📜 **Events** for every key action (DepositPaid, PaymentConfirmed, Approved, Released, DisputeRaised)

## 🏗️ Contract Structure
- **Constructor** — sets renter, landlord, signatories, and tenancy end date  
- **pay_deposit()** — renter deposits rent  
- **confirm_payment()** — landlord confirms payment  
- **approve()** — signatories approve release (4/6 needed)  
- **auto_release()** — automatically releases funds after tenancy end if no dispute  
- **raise_dispute()** — allows landlord/renter to block release  
- **get_status()** — view escrow state  

## 🚀 Build & Deploy
### Prerequisites
- Rust (>=1.89)
- `cargo-contract` (>=5.0.3)
- Substrate/ink! environment

### Build
```bash
cargo +stable contract build --release


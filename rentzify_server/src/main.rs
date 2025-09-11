use rent_escrow::rent_escrow::RentEscrow;
use ink::env::DefaultEnvironment;

fn main() {
    println!("Starting RentEscrow server test...");

    // Example: initialize RentEscrow (replace dummy AccountIds with your own)
    let renter: ink::prelude::vec::Vec<u8> = vec![1; 32]; // placeholder
    let landlord: ink::prelude::vec::Vec<u8> = vec![2; 32]; // placeholder
    let renter_signatories = vec![renter.clone(), renter.clone(), renter.clone()];
    let landlord_signatories = vec![landlord.clone(), landlord.clone(), landlord.clone()];

    let tenancy_end = 1_000_000;

    let _escrow = RentEscrow::new(
        renter.clone().into(),
        landlord.clone().into(),
        renter_signatories.into_iter().map(|x| x.into()).collect(),
        landlord_signatories.into_iter().map(|x| x.into()).collect(),
        tenancy_end,
    );

    println!("RentEscrow initialized!");
}

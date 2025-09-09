#!/usr/bin/env bash
set -e

echo "🚀 Setting up ink! v6.0.0-alpha.1 and cargo-contract v6.0.0-alpha.1"

# 1. Install correct nightly toolchain
rustup toolchain install nightly-2024-05-20 --component rust-src --target wasm32-unknown-unknown
rustup default stable
rustup override set nightly-2024-05-20

# 2. Add wasm target for contract builds
rustup target add wasm32-unknown-unknown --toolchain nightly-2024-05-20

# 3. Remove any old cargo-contract
cargo uninstall cargo-contract || true

# 4. Clone correct version of cargo-contract
rm -rf cargo-contract
git clone https://github.com/use-ink/cargo-contract
cd cargo-contract
git checkout v6.0.0-alpha.1

# 5. Build cargo-contract from source
cargo +nightly-2024-05-20 build --release

# 6. Install binary globally
sudo cp target/release/cargo-contract /usr/local/bin/

# 7. Verify installation
cargo-contract --version

echo "✅ Setup complete! You are now running:"
cargo-contract --version
echo "with ink! v6.0.0-alpha.1"

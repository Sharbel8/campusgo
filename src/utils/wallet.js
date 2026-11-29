// The wallet is two fields on the signed-in account:
// walletBalance and transactions. A new account starts at 0.
import { loadSession, saveAccount } from './account';

export async function loadWallet() {
  const session = await loadSession();
  if (session === null) {
    return { balance: 0, transactions: [] };
  }
  return { balance: session.walletBalance, transactions: session.transactions };
}

export async function saveWallet(balance, transactions) {
  await saveAccount({ walletBalance: balance, transactions: transactions });
}

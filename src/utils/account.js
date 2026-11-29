// Everything that belongs to one person lives on their account:
// wallet, transactions, orders, saved locations, and the cart.
// 'users' is the list of accounts. 'session' is a copy of the
// one who is signed in, so screens can read it without searching.
import AsyncStorage from '@react-native-async-storage/async-storage';

// A brand-new account starts empty. Missing fields on an older
// account are treated the same way, so they do not inherit
// another person's orders or cart.
export function withAccountData(account) {
  const next = { ...account };
  if (typeof next.walletBalance !== 'number') {
    next.walletBalance = 0;
  }
  if (!next.transactions) {
    next.transactions = [];
  }
  if (!next.orders) {
    next.orders = [];
  }
  if (!next.locations) {
    next.locations = [];
  }
  if (!next.cart) {
    next.cart = [];
  }
  return next;
}

export async function loadSession() {
  const raw = await AsyncStorage.getItem('session');
  if (raw === null) {
    return null;
  }
  return withAccountData(JSON.parse(raw));
}

// Updates only the fields passed in, on both the account and the session.
export async function saveAccount(fields) {
  const rawSession = await AsyncStorage.getItem('session');
  if (rawSession === null) {
    return null;
  }
  const session = { ...JSON.parse(rawSession), ...fields };

  const rawUsers = await AsyncStorage.getItem('users');
  const users = rawUsers ? JSON.parse(rawUsers) : [];
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === session.email) {
      users[i] = { ...users[i], ...fields };
    }
  }

  await AsyncStorage.setItem('users', JSON.stringify(users));
  await AsyncStorage.setItem('session', JSON.stringify(session));
  return session;
}

export async function loadOrders() {
  const session = await loadSession();
  return session ? session.orders : [];
}

export async function saveOrders(orders) {
  await saveAccount({ orders: orders });
}

export async function loadLocations() {
  const session = await loadSession();
  return session ? session.locations : [];
}

export async function saveLocations(locations) {
  await saveAccount({ locations: locations });
}

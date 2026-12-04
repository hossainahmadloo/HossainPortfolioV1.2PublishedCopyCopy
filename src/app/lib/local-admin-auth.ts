const DATABASE_NAME = "hossain-portfolio-cms";
const DATABASE_VERSION = 1;
const STORE_NAME = "local-auth";
const ACCOUNT_KEY = "account";
const SESSION_KEY = "session";
const PASSWORD_ITERATIONS = 210_000;
const SESSION_LIFETIME = 7 * 24 * 60 * 60 * 1000;

type StoredValue<T> = {
  key: string;
  value: T;
};

type LocalAdminAccount = {
  id: string;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
};

export type LocalAdminUser = {
  id: string;
  email: string;
};

export type LocalAdminSession = {
  token: string;
  user: LocalAdminUser;
  expiresAt: number;
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: "key" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("دسترسی به پایگاه داده محلی مسدود شده است."));
  });
}

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getValue<T>(key: string): Promise<T | null> {
  const database = await openDatabase();
  try {
    const transaction = database.transaction(STORE_NAME, "readonly");
    const record = await requestResult(
      transaction.objectStore(STORE_NAME).get(key) as IDBRequest<StoredValue<T> | undefined>,
    );
    return record?.value ?? null;
  } finally {
    database.close();
  }
}

async function setValue<T>(key: string, value: T): Promise<void> {
  const database = await openDatabase();
  try {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    await requestResult(transaction.objectStore(STORE_NAME).put({ key, value }));
  } finally {
    database.close();
  }
}

async function deleteValue(key: string): Promise<void> {
  const database = await openDatabase();
  try {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    await requestResult(transaction.objectStore(STORE_NAME).delete(key));
  } finally {
    database.close();
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

async function derivePasswordHash(password: string, salt: Uint8Array): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt,
      iterations: PASSWORD_ITERATIONS,
    },
    key,
    256,
  );
  return bytesToBase64(new Uint8Array(bits));
}

function hashesMatch(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

function createSession(account: LocalAdminAccount): LocalAdminSession {
  return {
    token: crypto.randomUUID(),
    user: { id: account.id, email: account.email },
    expiresAt: Date.now() + SESSION_LIFETIME,
  };
}

export async function hasLocalAdminAccount(): Promise<boolean> {
  return Boolean(await getValue<LocalAdminAccount>(ACCOUNT_KEY));
}

export async function createLocalAdminAccount(
  email: string,
  password: string,
): Promise<LocalAdminSession> {
  if (await hasLocalAdminAccount()) {
    throw new Error("ACCOUNT_EXISTS");
  }

  const normalizedEmail = email.trim().toLocaleLowerCase("en-US");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const account: LocalAdminAccount = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    passwordHash: await derivePasswordHash(password, salt),
    passwordSalt: bytesToBase64(salt),
    createdAt: new Date().toISOString(),
  };
  const session = createSession(account);
  await setValue(ACCOUNT_KEY, account);
  await setValue(SESSION_KEY, session);
  return session;
}

export async function signInLocalAdmin(
  email: string,
  password: string,
): Promise<LocalAdminSession | null> {
  const account = await getValue<LocalAdminAccount>(ACCOUNT_KEY);
  if (!account || account.email !== email.trim().toLocaleLowerCase("en-US")) return null;

  const passwordHash = await derivePasswordHash(
    password,
    base64ToBytes(account.passwordSalt),
  );
  if (!hashesMatch(passwordHash, account.passwordHash)) return null;

  const session = createSession(account);
  await setValue(SESSION_KEY, session);
  return session;
}

export async function getLocalAdminSession(): Promise<LocalAdminSession | null> {
  const [account, session] = await Promise.all([
    getValue<LocalAdminAccount>(ACCOUNT_KEY),
    getValue<LocalAdminSession>(SESSION_KEY),
  ]);
  if (
    !account ||
    !session ||
    session.user.id !== account.id ||
    session.expiresAt <= Date.now()
  ) {
    if (session) await deleteValue(SESSION_KEY);
    return null;
  }
  return session;
}

export async function signOutLocalAdmin(): Promise<void> {
  await deleteValue(SESSION_KEY);
}

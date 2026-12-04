import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  createLocalAdminAccount,
  getLocalAdminSession,
  hasLocalAdminAccount,
  signInLocalAdmin,
  signOutLocalAdmin,
  type LocalAdminSession,
  type LocalAdminUser,
} from "../lib/local-admin-auth";

export type AdminSignInErrorCode =
  | "INVALID_CREDENTIALS"
  | "ACCOUNT_EXISTS"
  | "PASSWORD_TOO_SHORT"
  | "STORAGE_UNAVAILABLE";

export class AdminSignInError extends Error {
  code: AdminSignInErrorCode;

  constructor(code: AdminSignInErrorCode) {
    super(code);
    this.code = code;
  }
}

type AdminAuthValue = {
  session: LocalAdminSession | null;
  user: LocalAdminUser | null;
  isLoading: boolean;
  isAdmin: boolean;
  needsSetup: boolean;
  setup: (email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AdminAuthContext = createContext<AdminAuthValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<LocalAdminSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function initialize() {
      try {
        const [hasAccount, storedSession] = await Promise.all([
          hasLocalAdminAccount(),
          getLocalAdminSession(),
        ]);
        if (!mounted) return;
        setNeedsSetup(!hasAccount);
        setSession(storedSession);
      } catch {
        if (mounted) {
          setNeedsSetup(true);
          setSession(null);
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    void initialize();

    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo<AdminAuthValue>(
    () => ({
      session,
      user: session?.user ?? null,
      isLoading,
      isAdmin: Boolean(session),
      needsSetup,
      async setup(email, password) {
        if (password.length < 8) {
          throw new AdminSignInError("PASSWORD_TOO_SHORT");
        }
        try {
          const nextSession = await createLocalAdminAccount(email, password);
          setSession(nextSession);
          setNeedsSetup(false);
        } catch (cause) {
          if (cause instanceof Error && cause.message === "ACCOUNT_EXISTS") {
            setNeedsSetup(false);
            throw new AdminSignInError("ACCOUNT_EXISTS");
          }
          throw new AdminSignInError("STORAGE_UNAVAILABLE");
        }
      },
      async signIn(email, password) {
        try {
          const nextSession = await signInLocalAdmin(email, password);
          if (!nextSession) throw new AdminSignInError("INVALID_CREDENTIALS");
          setSession(nextSession);
        } catch (cause) {
          if (cause instanceof AdminSignInError) throw cause;
          throw new AdminSignInError("STORAGE_UNAVAILABLE");
        }
      },
      async signOut() {
        await signOutLocalAdmin();
        setSession(null);
      },
    }),
    [session, isLoading, needsSetup],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  return context;
}

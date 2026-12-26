import { AppwriteException } from "appwrite";
import { type ReactNode, useCallback, useEffect, useState } from "react";

import authService from "../services/auth.service";
import getErrorMessage from "../utils/getErrorMessage";
import { AuthContext, type AuthUser } from "./auth-context";

type AuthProviderProps = {
  children: ReactNode;
};

type AuthState = {
  user: AuthUser | null;
  isLoading: boolean;
  error: string | null;
};

function isUnauthenticatedError(error: unknown): boolean {
  // Distinguishes Appwrite's unauthenticated-session response
  // from other errors that should be reported to the UI.
  return (
    error instanceof AppwriteException &&
    error.code === 401 &&
    error.type === "general_unauthorized_scope"
  );
}

function AuthProvider({ children }: AuthProviderProps) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null,
  });

  // Read the latest cleanup flag before applying results from an
  // async auth check, preventing outdated requests from updating state.
  const checkAuth = useCallback(async (isIgnored: () => boolean) => {
    if (!isIgnored()) {
      setAuthState((prevState) => ({
        ...prevState,
        isLoading: true,
        error: null,
      }));
    }

    try {
      const currentUser = await authService.getCurrentUser();

      if (!isIgnored()) {
        setAuthState((prevState) => ({
          ...prevState,
          user: currentUser,
        }));
      }
    } catch (error) {
      if (!isIgnored()) {
        if (isUnauthenticatedError(error)) {
          setAuthState((prevState) => ({
            ...prevState,
            user: null,
            error: null,
          }));
        } else {
          setAuthState((prevState) => ({
            ...prevState,
            error: getErrorMessage(error),
          }));
        }
      }
    } finally {
      if (!isIgnored()) {
        setAuthState((prevState) => ({
          ...prevState,
          isLoading: false,
        }));
      }
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    checkAuth(() => ignore);

    return () => {
      // Ignore results from an outdated auth check after effect cleanup.
      ignore = true;
    };
  }, [checkAuth]);

  const login = async (email: string, password: string) => {
    setAuthState((prevState) => ({
      ...prevState,
      isLoading: true,
      error: null,
    }));

    try {
      await authService.login({ email, password });
    } catch (error) {
      setAuthState((prevState) => ({
        ...prevState,
        isLoading: false,
        error: getErrorMessage(error),
      }));

      throw error;
    }

    // The old identity may belong to a previous session.
    setAuthState((prevState) => ({
      ...prevState,
      user: null,
      error: null,
    }));

    try {
      const currentUser = await authService.getCurrentUser();

      setAuthState((prevState) => ({
        ...prevState,
        user: currentUser,
        error: null,
      }));
    } catch (error) {
      // Login succeeded, but fetching the authenticated user failed.
      // Keep the user unset rather than assuming the identity is available.
      setAuthState((prevState) => ({
        ...prevState,
        user: null,
        error: getErrorMessage(error),
      }));

      throw error;
    } finally {
      setAuthState((prevState) => ({
        ...prevState,
        isLoading: false,
      }));
    }
  };

  const logout = async () => {
    setAuthState((prevState) => ({
      ...prevState,
      isLoading: true,
      error: null,
    }));

    try {
      await authService.logout();

      setAuthState((prevState) => ({
        ...prevState,
        user: null,
        error: null,
      }));
    } catch (error) {
      // A failed logout does not confirm that the session has ended.
      setAuthState((prevState) => ({
        ...prevState,
        error: getErrorMessage(error),
      }));

      throw error;
    } finally {
      setAuthState((prevState) => ({
        ...prevState,
        isLoading: false,
      }));
    }
  };

  const contextValue = {
    ...authState,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export default AuthProvider;

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import supabase from "../lib/supabaseClient";

const AuthContext = createContext(undefined);

function createEventId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();

  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [points, setPoints] = useState(0);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [pointsSyncError, setPointsSyncError] = useState(false);
  const [isSubscriber, setIsSubscriber] = useState(false);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);
  const [subscriptionError, setSubscriptionError] = useState(false);
  const subscriptionRequest = useRef(0);
  const currentUser = useRef(user);
  currentUser.current = user;

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return undefined;
    }

    let active = true;
    const applySession = (session) => {
      if (!active) return;
      const nextUser = session?.user || null;
      if (currentUser.current?.id !== nextUser?.id) {
        setPoints(0);
        setPointsSyncError(false);
        setIsSubscriber(false);
        setSubscriptionLoading(Boolean(nextUser));
        setSubscriptionError(false);
      }
      setUser(nextUser);
      setLoading(false);
    };

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setPointsSyncError(true);
          setLoading(false);
          return;
        }
        applySession(data.session);
      })
      .catch(() => {
        if (!active) return;
        setPointsSyncError(true);
        setLoading(false);
      });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      applySession(session);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const refreshSubscription = useCallback(async () => {
    const requestId = ++subscriptionRequest.current;
    if (!supabase || !user) {
      setIsSubscriber(false);
      setSubscriptionLoading(false);
      setSubscriptionError(false);
      return;
    }

    setSubscriptionLoading(true);
    setSubscriptionError(false);
    try {
      const { data, error } = await supabase
        .from("user_subscriptions")
        .select("status, expires_at")
        .eq("user_id", user.id)
        .maybeSingle();
      if (error) throw error;

      if (requestId === subscriptionRequest.current) {
        const isActive = data?.status === "active"
          && (!data.expires_at || new Date(data.expires_at).getTime() > Date.now());
        setIsSubscriber(isActive);
      }
    } catch (error) {
      console.error("Could not load subscription status:", error);
      if (requestId === subscriptionRequest.current) {
        setIsSubscriber(false);
        setSubscriptionError(true);
      }
    } finally {
      if (requestId === subscriptionRequest.current) {
        setSubscriptionLoading(false);
      }
    }
  }, [user]);

  useEffect(() => {
    refreshSubscription();
    return () => {
      subscriptionRequest.current += 1;
    };
  }, [refreshSubscription]);

  useEffect(() => {
    if (!supabase || !user || !isSubscriber) {
      setPoints(0);
      setPointsSyncError(false);
      return undefined;
    }

    let active = true;
    supabase
      .from("profiles")
      .select("total_points")
      .eq("id", user.id)
      .single()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setPointsSyncError(true);
          return;
        }
        setPoints(Number(data.total_points));
        setPointsSyncError(false);
      })
      .catch(() => {
        if (active) setPointsSyncError(true);
      });

    return () => {
      active = false;
    };
  }, [user, isSubscriber]);

  const signUp = useCallback(async (name, email, password) => {
    if (!supabase) throw new Error("Supabase no está configurado.");
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: name } },
    });
    if (error) throw error;
    return data;
  }, []);

  const signIn = useCallback(async (email, password) => {
    if (!supabase) throw new Error("Supabase no está configurado.");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }, []);

  const requestPasswordReset = useCallback(async (email) => {
    if (!supabase) throw new Error("Supabase no está configurado.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/restablecer-contrasena`,
    });
    if (error) throw error;
  }, []);

  const updatePassword = useCallback(async (password) => {
    if (!supabase) throw new Error("Supabase no está configurado.");
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) throw new Error("Supabase no está configurado.");
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  const awardPoint = useCallback(async (gameId) => {
    if (!supabase || !user || !isSubscriber) return false;

    try {
      const { data, error } = await supabase.rpc("award_point", {
        p_event_id: createEventId(),
        p_game_id: gameId,
      });
      if (error) {
        if (currentUser.current?.id === user.id) setPointsSyncError(true);
        return false;
      }

      if (currentUser.current?.id === user.id) {
        setPoints((currentPoints) => Math.max(currentPoints, Number(data)));
        setPointsSyncError(false);
      }
      return true;
    } catch (awardError) {
      console.error(awardError);
      if (currentUser.current?.id === user.id) setPointsSyncError(true);
      return false;
    }
  }, [isSubscriber, user]);

  const value = useMemo(() => ({
    user,
    points,
    loading,
    isConfigured: Boolean(supabase),
    pointsSyncError,
    isSubscriber,
    subscriptionLoading,
    subscriptionError,
    refreshSubscription,
    signUp,
    signIn,
    requestPasswordReset,
    updatePassword,
    signOut,
    awardPoint,
  }), [
    user,
    points,
    loading,
    pointsSyncError,
    isSubscriber,
    subscriptionLoading,
    subscriptionError,
    refreshSubscription,
    signUp,
    signIn,
    requestPasswordReset,
    updatePassword,
    signOut,
    awardPoint,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
}

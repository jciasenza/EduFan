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
  const [pointsLoading, setPointsLoading] = useState(false);
  const [isSubscriber, setIsSubscriber] = useState(false);
  const [subscriptionPlan, setSubscriptionPlan] = useState(null);
  const [subscriptionExpiresAt, setSubscriptionExpiresAt] = useState(null);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);
  const [subscriptionError, setSubscriptionError] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminRoleLoading, setAdminRoleLoading] = useState(false);
  const [adminRoleError, setAdminRoleError] = useState(false);
  const [achievements, setAchievements] = useState([]);
  const [achievementsLoading, setAchievementsLoading] = useState(false);
  const [achievementsInitialized, setAchievementsInitialized] = useState(false);
  const [achievementsError, setAchievementsError] = useState(false);
  const subscriptionRequest = useRef(0);
  const achievementRequest = useRef(0);
  const currentSubscriber = useRef(isSubscriber);
  const currentUser = useRef(user);
  currentSubscriber.current = isSubscriber;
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
        setPointsLoading(Boolean(nextUser));
        setIsSubscriber(false);
        setSubscriptionPlan(null);
        setSubscriptionExpiresAt(null);
        setSubscriptionLoading(Boolean(nextUser));
        setSubscriptionError(false);
        setIsAdmin(false);
        setAdminRoleLoading(Boolean(nextUser));
        setAdminRoleError(false);
        setAchievements([]);
        setAchievementsLoading(Boolean(nextUser));
        setAchievementsInitialized(false);
        setAchievementsError(false);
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
      setSubscriptionPlan(null);
      setSubscriptionExpiresAt(null);
      setSubscriptionLoading(false);
      setSubscriptionError(false);
      setPointsLoading(false);
      return false;
    }

    setSubscriptionLoading(true);
    setSubscriptionError(false);
    try {
      const { data, error } = await supabase
        .from("user_subscriptions")
        .select("status, plan_id, expires_at")
        .eq("user_id", user.id)
        .maybeSingle();
      if (error) throw error;

      if (requestId === subscriptionRequest.current) {
        const isActive = data?.status === "active"
          && (!data.expires_at || new Date(data.expires_at).getTime() > Date.now());
        if (isActive && !currentSubscriber.current) setPointsLoading(true);
        setIsSubscriber(isActive);
        setSubscriptionPlan(isActive ? data.plan_id : null);
        setSubscriptionExpiresAt(isActive ? data.expires_at : null);
        if (!isActive) {
          setPoints(0);
          setPointsSyncError(false);
          setPointsLoading(false);
        }
        return isActive;
      }
      return false;
    } catch (error) {
      console.error("Could not load subscription status:", error);
      if (requestId === subscriptionRequest.current) {
        setIsSubscriber(false);
        setSubscriptionPlan(null);
        setSubscriptionExpiresAt(null);
        setSubscriptionError(true);
        setPointsLoading(false);
      }
      return false;
    } finally {
      if (requestId === subscriptionRequest.current) {
        setSubscriptionLoading(false);
      }
    }
  }, [user]);

  const refreshAchievements = useCallback(async () => {
    const requestId = ++achievementRequest.current;
    if (!supabase || !user || !isSubscriber) {
      setAchievements([]);
      setAchievementsLoading(false);
      setAchievementsError(false);
      return [];
    }

    setAchievementsLoading(true);
    setAchievementsError(false);
    try {
      const { data, error } = await supabase.rpc("get_current_user_achievements");
      if (error) throw error;
      if (!Array.isArray(data) || data.some((achievement) => typeof achievement !== "string")) {
        throw new Error("The achievement response is invalid.");
      }
      if (requestId === achievementRequest.current) setAchievements(data);
      return data;
    } catch (error) {
      console.error("Could not load user achievements:", error);
      if (requestId === achievementRequest.current) {
        setAchievementsError(true);
      }
      return [];
    } finally {
      if (requestId === achievementRequest.current) {
        setAchievementsLoading(false);
        setAchievementsInitialized(true);
      }
    }
  }, [isSubscriber, user]);

  useEffect(() => {
    refreshAchievements();
    return () => {
      achievementRequest.current += 1;
    };
  }, [points, refreshAchievements]);

  useEffect(() => {
    const handleProgressSaved = () => { refreshAchievements(); };
    window.addEventListener("edufan:game-progress-saved", handleProgressSaved);
    return () => {
      window.removeEventListener("edufan:game-progress-saved", handleProgressSaved);
    };
  }, [refreshAchievements]);

  useEffect(() => {
    refreshSubscription();
    return () => {
      subscriptionRequest.current += 1;
    };
  }, [refreshSubscription]);

  useEffect(() => {
    let active = true;
    if (!supabase || !user) {
      setIsAdmin(false);
      setAdminRoleLoading(false);
      setAdminRoleError(false);
      return () => { active = false; };
    }

    setAdminRoleLoading(true);
    setAdminRoleError(false);
    supabase.rpc("get_current_user_role")
      .then(({ data, error }) => {
        if (error) throw error;
        if (active) setIsAdmin(data === "admin");
      })
      .catch((error) => {
        console.error("Could not load user role:", error);
        if (active) {
          setIsAdmin(false);
          setAdminRoleError(true);
        }
      })
      .finally(() => {
        if (active) setAdminRoleLoading(false);
      });

    return () => { active = false; };
  }, [user]);

  useEffect(() => {
    if (!supabase || !user || !isSubscriber) {
      setPoints(0);
      setPointsSyncError(false);
      setPointsLoading(false);
      return undefined;
    }

    let active = true;
    setPointsLoading(true);
    supabase
      .from("profiles")
      .select("total_points")
      .eq("id", user.id)
      .single()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setPointsSyncError(true);
          setPointsLoading(false);
          return;
        }
        setPoints(Number(data.total_points));
        setPointsSyncError(false);
        setPointsLoading(false);
      })
      .catch(() => {
        if (active) {
          setPointsSyncError(true);
          setPointsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [user, isSubscriber]);

  const activateTestSubscription = useCallback(async (planId) => {
    if (!supabase || !user) throw new Error("Inicia sesión para activar un plan de prueba.");
    const { error } = await supabase.rpc("activate_test_subscription", {
      p_plan_id: planId,
    });
    if (error) throw error;
    const active = await refreshSubscription();
    if (!active) throw new Error("No se pudo confirmar la suscripción de prueba.");
  }, [refreshSubscription, user]);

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
    pointsLoading,
    isSubscriber,
    subscriptionPlan,
    subscriptionExpiresAt,
    subscriptionLoading,
    subscriptionError,
    refreshSubscription,
    activateTestSubscription,
    isAdmin,
    adminRoleLoading,
    adminRoleError,
    achievements,
    achievementsLoading,
    achievementsInitialized,
    achievementsError,
    refreshAchievements,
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
    pointsLoading,
    isSubscriber,
    subscriptionPlan,
    subscriptionExpiresAt,
    subscriptionLoading,
    subscriptionError,
    refreshSubscription,
    activateTestSubscription,
    isAdmin,
    adminRoleLoading,
    adminRoleError,
    achievements,
    achievementsLoading,
    achievementsInitialized,
    achievementsError,
    refreshAchievements,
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

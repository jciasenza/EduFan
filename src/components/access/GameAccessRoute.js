import React from "react";
import { Alert } from "@mui/material";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useGameCatalog } from "../../context/GameCatalogContext";
import { useLanguage } from "../../context/LanguageContext";
import Loading from "../ui/Loading";

export default function GameAccessRoute({ gameId, Component, requireSubscription = false }) {
  const { translations } = useLanguage();
  const t = translations.plusPage || {};
  const {
    loading: authLoading,
    isSubscriber,
    subscriptionLoading,
    subscriptionError,
  } = useAuth();
  const {
    games,
    loading: catalogLoading,
    error: catalogError,
  } = useGameCatalog();

  if (authLoading || subscriptionLoading || catalogLoading) {
    return <Loading />;
  }

  if (subscriptionError) {
    return (
      <Alert severity="error" role="alert">
        {t.subscriptionError}
      </Alert>
    );
  }

  if (catalogError) {
    return <Alert severity="error" role="alert">{catalogError}</Alert>;
  }

  const game = games.find((entry) => entry.id === gameId);
  if (!isSubscriber && (requireSubscription || !(Number(game?.freeDemoMaxLevel) > 0))) {
    return <Navigate to="/plus" replace />;
  }

  return (
    <React.Suspense fallback={<Loading />}>
      <Component />
    </React.Suspense>
  );
}

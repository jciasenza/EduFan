import React from "react";
import { Alert, Typography } from "@mui/material";
import { AutoAwesome, EmojiEvents, WorkspacePremium } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import AppButton from "../../components/ui/AppButton";
import Loading from "../../components/ui/Loading";
import "./MyPlanPage.css";

export default function MyPlanPage() {
  const { language, translations } = useLanguage();
  const t = translations.myPlanPage || {};
  const planT = translations.plusPage || {};
  const {
    loading: authLoading,
    user,
    isSubscriber,
    subscriptionPlan,
    subscriptionExpiresAt,
    subscriptionLoading,
    subscriptionError,
    refreshSubscription,
  } = useAuth();

  const activePlanLabel = planT.activePlan?.replace(
    "{plan}",
    planT.planNames?.[subscriptionPlan] || subscriptionPlan || "",
  ) || planT.subscriberStatus;
  const expirationLabel = subscriptionExpiresAt
    ? planT.expiresOn?.replace(
      "{date}",
      formatSubscriptionDate(subscriptionExpiresAt, language),
    )
    : planT.noExpiry;

  if (authLoading) {
    return <Loading />;
  }

  return (
    <main className="my-plan-page">
      <header className="my-plan-heading">
        <Typography component="h1" variant="h2">{t.title}</Typography>
        <Typography>{t.description}</Typography>
      </header>

      {user ? (
        <Alert
          className="my-plan-status"
          severity={subscriptionError ? "error" : isSubscriber ? "success" : "info"}
          role={subscriptionError ? "alert" : "status"}
          action={
            <AppButton
              variant="secondary"
              size="small"
              disabled={subscriptionLoading}
              onClick={refreshSubscription}
            >
              {subscriptionLoading ? planT.checkingSubscription : planT.refreshSubscription}
            </AppButton>
          }
        >
          {subscriptionError ? (
            planT.subscriptionError
          ) : subscriptionLoading ? (
            planT.checkingSubscription
          ) : isSubscriber ? (
            <div className="my-plan-details">
              <span>{planT.subscriberStatus}</span>
              <strong>{activePlanLabel}</strong>
              <span>{expirationLabel}</span>
            </div>
          ) : (
            planT.freeAccountStatus
          )}
        </Alert>
      ) : (
        <Alert className="my-plan-status" severity="info" role="status">
          {t.signInPrompt}{" "}
          <Link to="/iniciar-sesion">{t.login}</Link>
        </Alert>
      )}

      <div className="my-plan-actions">
        <AppButton
          component={Link}
          to="/plus"
          startIcon={isSubscriber ? <WorkspacePremium /> : <AutoAwesome />}
        >
          {isSubscriber ? t.updatePlan : t.viewPlans}
        </AppButton>
        {isSubscriber && user && (
          <AppButton
            component={Link}
            to="/mi-progreso"
            variant="secondary"
            startIcon={<EmojiEvents />}
          >
            {t.viewProgress}
          </AppButton>
        )}
      </div>
    </main>
  );
}

function formatSubscriptionDate(date, language) {
  return new Intl.DateTimeFormat(language === "es" ? "es-AR" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputLabel,
  LinearProgress,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { DeleteForever, People, Refresh, Save } from "@mui/icons-material";
import supabase from "../../lib/supabaseClient";
import { useLanguage } from "../../context/LanguageContext";
import { useGameCatalog } from "../../context/GameCatalogContext";
import Loading from "../../components/ui/Loading";
import "./AdminPage.css";

export default function AdminPage() {
  const { language, translations } = useLanguage();
  const { games } = useGameCatalog();
  const t = translations.adminPage || {};
  const [accounts, setAccounts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [planId, setPlanId] = useState("none");
  const [isActive, setIsActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [saved, setSaved] = useState(false);
  const [userToReset, setUserToReset] = useState(null);
  const [resetting, setResetting] = useState(false);
  const [resetError, setResetError] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let active = true;
    const loadAccounts = async () => {
      setLoading(true);
      setError(false);
      try {
        const { data, error: loadError } = await supabase.rpc("admin_list_users");
        if (loadError) throw loadError;
        if (active) {
          setAccounts(data || []);
          setSelectedId((currentId) => (
            data?.some((account) => account.user_id === currentId)
              ? currentId
              : data?.[0]?.user_id || ""
          ));
        }
      } catch (loadError) {
        console.error("Could not load admin user list:", loadError);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadAccounts();
    return () => { active = false; };
  }, [reloadCount]);

  const selectedAccount = useMemo(
    () => accounts.find((account) => account.user_id === selectedId) || null,
    [accounts, selectedId],
  );

  useEffect(() => {
    if (!selectedAccount) return;
    setDisplayName(selectedAccount.display_name || "");
    setPlanId(selectedAccount.plan_id || "none");
    setIsActive(selectedAccount.subscription_status === "active");
    setSaved(false);
    setSaveError(false);
  }, [selectedAccount]);

  const saveAccount = async (event) => {
    event.preventDefault();
    if (!selectedAccount) return;

    setSaving(true);
    setSaveError(false);
    setSaved(false);
    try {
      const { error: updateError } = await supabase.rpc("admin_update_user", {
        p_user_id: selectedAccount.user_id,
        p_display_name: displayName,
        p_plan_id: planId === "none" ? null : planId,
        p_active: planId !== "none" && isActive,
      });
      if (updateError) throw updateError;
      setSaved(true);
      setReloadCount((count) => count + 1);
    } catch (updateError) {
      console.error("Could not update user account:", updateError);
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  };

  const resetUserProgress = async () => {
    if (!userToReset || resetting) return;

    setResetting(true);
    setResetError(false);
    try {
      const { error: resetRequestError } = await supabase.rpc(
        "admin_reset_user_progress",
        { p_user_id: userToReset.user_id },
      );
      if (resetRequestError) throw resetRequestError;

      setAccounts((currentAccounts) => currentAccounts.map((account) => (
        account.user_id === userToReset.user_id
          ? { ...account, total_points: 0, progress: [] }
          : account
      )));
      setResetDone(true);
      setUserToReset(null);
    } catch (requestError) {
      console.error("Could not reset user progress:", requestError);
      setResetError(true);
    } finally {
      setResetting(false);
    }
  };

  if (loading && !accounts.length) return <Loading message={t.loading} />;

  const gameTitleById = new Map(games.map((game) => [game.id, game.title]));
  const formatExpiry = (expiresAt) => {
    if (!expiresAt) return t.noExpiry;
    return new Date(expiresAt).toLocaleDateString(language === "es" ? "es" : "en");
  };

  return (
    <main className="admin-page">
      <header className="admin-heading">
        <span className="admin-heading-icon"><People aria-hidden="true" /></span>
        <div>
          <Typography component="h1" variant="h2">{t.title}</Typography>
          <Typography>{t.description}</Typography>
        </div>
        <Button
          variant="outlined"
          startIcon={<Refresh />}
          disabled={loading}
          onClick={() => setReloadCount((count) => count + 1)}
        >
          {t.refresh}
        </Button>
      </header>

      {error && <Alert severity="error" role="alert">{t.loadError}</Alert>}
      {loading && accounts.length > 0 && <LinearProgress className="admin-loading-bar" />}

      {!error && (
        <div className="admin-layout">
          <section className="admin-account-list" aria-labelledby="admin-accounts-title">
            <Typography component="h2" id="admin-accounts-title">
              {t.accounts} ({accounts.length})
            </Typography>
            {accounts.length ? accounts.map((account) => (
              <button
                type="button"
                key={account.user_id}
                className={`admin-account-option${account.user_id === selectedId ? " is-selected" : ""}`}
                onClick={() => {
                  setSelectedId(account.user_id);
                  setResetDone(false);
                  setResetError(false);
                }}
              >
                <strong>{account.display_name || account.email || t.unnamed}</strong>
                <span>{account.email}</span>
                <span>
                  {account.subscription_status === "active"
                    ? t.activePlan.replace("{plan}", t.plans?.[account.plan_id] || account.plan_id)
                    : t.freePlan}
                </span>
              </button>
            )) : (
              <Typography className="admin-empty">{t.noAccounts}</Typography>
            )}
          </section>

          {selectedAccount && (
            <div className="admin-account-detail">
              <Card className="admin-edit-card" component="section">
                <Typography component="h2">{t.editTitle}</Typography>
                <Typography className="admin-account-email">{selectedAccount.email}</Typography>
                <form onSubmit={saveAccount}>
                  <TextField
                    fullWidth
                    label={t.displayName}
                    value={displayName}
                    inputProps={{ maxLength: 120 }}
                    onChange={(event) => setDisplayName(event.target.value)}
                  />
                  <FormControl fullWidth>
                    <InputLabel id="admin-plan-label">{t.plan}</InputLabel>
                    <Select
                      labelId="admin-plan-label"
                      value={planId}
                      label={t.plan}
                      onChange={(event) => setPlanId(event.target.value)}
                    >
                      <MenuItem value="none">{t.noPlan}</MenuItem>
                      <MenuItem value="monthly">{t.plans?.monthly}</MenuItem>
                      <MenuItem value="yearly">{t.plans?.yearly}</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControlLabel
                    control={(
                      <Checkbox
                        checked={isActive}
                        disabled={planId === "none"}
                        onChange={(event) => setIsActive(event.target.checked)}
                      />
                    )}
                    label={t.activeSubscription}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<Save />}
                    disabled={saving || !displayName.trim()}
                  >
                    {saving ? t.saving : t.save}
                  </Button>
                </form>
                {saveError && <Alert severity="error" role="alert">{t.saveError}</Alert>}
                {saved && <Alert severity="success" role="status">{t.saved}</Alert>}
              </Card>

              <Card className="admin-progress-card" component="section">
                <div className="admin-progress-heading">
                  <Typography component="h2">{t.progressTitle}</Typography>
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteForever />}
                    onClick={() => {
                      setResetError(false);
                      setResetDone(false);
                      setUserToReset(selectedAccount);
                    }}
                  >
                    {t.resetProgress}
                  </Button>
                </div>
                <div className="admin-progress-summary">
                  <span>{t.points}: <strong>{selectedAccount.total_points || 0}</strong></span>
                  <span>{t.role}: <strong>{selectedAccount.role}</strong></span>
                  {selectedAccount.subscription_status === "active" && (
                    <span>
                      {t.expires}: <strong>{formatExpiry(selectedAccount.expires_at)}</strong>
                    </span>
                  )}
                </div>
                {resetDone && (
                  <Alert severity="success" role="status">
                    {t.resetSuccess}
                  </Alert>
                )}
                {selectedAccount.progress?.length ? (
                  <ul className="admin-progress-list">
                    {selectedAccount.progress.map((progress) => (
                      <li key={`${progress.game_id}:${progress.volume}`}>
                        <strong>{gameTitleById.get(progress.game_id) || progress.game_id}</strong>
                        <span>
                          {t.volume} {progress.volume} · {t.level} {progress.highest_completed_level}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Typography className="admin-empty">{t.noProgress}</Typography>
                )}
              </Card>
            </div>
          )}
        </div>
      )}

      <Dialog
        open={Boolean(userToReset)}
        onClose={() => {
          if (!resetting) {
            setUserToReset(null);
            setResetError(false);
          }
        }}
        aria-labelledby="admin-reset-title"
        aria-describedby="admin-reset-description"
      >
        <DialogTitle id="admin-reset-title">{t.resetConfirmTitle}</DialogTitle>
        <DialogContent>
          <DialogContentText id="admin-reset-description">
            {t.resetConfirmMessage?.replace(
              "{user}",
              userToReset?.display_name || userToReset?.email || t.unnamed,
            )}
          </DialogContentText>
          {resetError && (
            <Alert severity="error" role="alert">{t.resetError}</Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setUserToReset(null)}
            disabled={resetting}
          >
            {t.resetCancel}
          </Button>
          <Button
            color="error"
            variant="contained"
            startIcon={<DeleteForever />}
            onClick={resetUserProgress}
            disabled={resetting}
          >
            {resetting ? t.resetting : t.resetConfirm}
          </Button>
        </DialogActions>
      </Dialog>
    </main>
  );
}

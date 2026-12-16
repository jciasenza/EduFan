import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Drawer,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import {
  ArrowDropDown,
  AdminPanelSettings,
  Close,
  DarkMode,
  EmojiEvents,
  Login,
  LightMode,
  Lock,
  Logout,
  Menu as MenuIcon,
  WorkspacePremium,
} from "@mui/icons-material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useGameCatalog } from "../context/GameCatalogContext";
import { useTheme } from "../context/ThemeContext";
import {
  canAccessEntry,
  canAccessGameEntry,
  getAchievementTitles,
  getUnlockRequirementText,
  sortUnlockEntries,
} from "../config/gameAccess";
import getCatalogIcon from "./games/catalogIcons";
import AppButton from "./ui/AppButton";
import "./Header.css";

const categoryRoutes = {
  words: "/juegos/contador-palabras",
  "tongue-twisters": "/juegos/trabalenguas",
  stories: "/juegos/cuentos",
  riddles: "/juegos/adivinanzas",
  math: "/juegos/matematicas",
  resources: "/juegos/rompecabezas",
  "shapes-colors": "/juegos/figuras-colores",
  songs: "/juegos/canciones",
  science: "/juegos/ciencia",
  "world-history": "/juegos/historia-mundial",
  english: "/juegos/ingles",
  memory: "/juegos/memoria",
};

export default function Header() {
  const { language, setLanguage, translations } = useLanguage();
  const {
    categories,
    games,
    loading: catalogLoading,
    error: catalogError,
  } = useGameCatalog();
  const {
    loading: authLoading,
    user,
    points,
    pointsLoading,
    pointsSyncError,
    isSubscriber,
    achievements,
    achievementsLoading,
    achievementsError,
    isAdmin,
    subscriptionLoading,
    subscriptionError,
    signOut,
  } = useAuth();
  const { themeMode, toggleTheme } = useTheme();
  const t = translations.header || {};
  const accessText = translations.home || {};
  const achievementTitles = getAchievementTitles(translations);
  const accountName = user?.user_metadata?.display_name || user?.email || "";
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authActionError, setAuthActionError] = useState(false);
  const [accountMenuAnchor, setAccountMenuAnchor] = useState(null);
  const [unlockedItems, setUnlockedItems] = useState([]);
  const unlockBaseline = useRef(null);

  const handleSignOut = () => {
    setAccountMenuAnchor(null);
    setMobileMenuOpen(false);
    setAuthActionError(false);
    signOut().catch(() => setAuthActionError(true));
  };

  const closeAccountMenu = () => setAccountMenuAnchor(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1051px)");
    const closeMenuOnDesktop = (event) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    desktopQuery.addEventListener("change", closeMenuOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeMenuOnDesktop);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const accessReady = !authLoading
      && !subscriptionLoading
      && !catalogLoading
      && !catalogError
      && !pointsSyncError
      && !subscriptionError
      && !achievementsError
      && (!isSubscriber || (!pointsLoading && !achievementsLoading));
    if (!accessReady) return;

    const availableItems = getAvailableItems({
      categories,
      games,
      isSubscriber,
      points,
      achievements,
    });
    const currentIds = new Set(availableItems.map(({ key }) => key));
    const previous = unlockBaseline.current;
    if (!previous || previous.userId !== user?.id || previous.isSubscriber !== isSubscriber) {
      if (previous && previous.userId !== user?.id) setUnlockedItems([]);
      unlockBaseline.current = { userId: user?.id, isSubscriber, ids: currentIds };
      return;
    }

    const newItems = availableItems.filter(({ key }) => !previous.ids.has(key));
    unlockBaseline.current = { userId: user?.id, isSubscriber, ids: currentIds };
    if (newItems.length) setUnlockedItems(newItems);
  }, [
    achievements,
    achievementsError,
    achievementsLoading,
    authLoading,
    catalogError,
    catalogLoading,
    categories,
    games,
    isSubscriber,
    points,
    pointsLoading,
    pointsSyncError,
    subscriptionError,
    subscriptionLoading,
    user?.id,
  ]);

  const openCategory = (categoryId, isLocked = false) => {
    setMobileMenuOpen(false);
    navigate(isLocked
      ? isSubscriber ? "/mi-progreso" : "/plus"
      : `/?category=${categoryId}`);
  };

  const isCategoryLocked = (category) => {
    const categoryHasDemo = games.some((game) => (
      game.category_id === category.id && game.freeDemoMaxLevel > 0
    ));
    return !canAccessEntry({
      isSubscriber,
      points,
      requiredPoints: category.unlockPoints,
      alternateAchievements: category.unlockAchievement
        ? [category.unlockAchievement]
        : [],
      earnedAchievements: achievements,
      hasDemo: categoryHasDemo,
      isLoading: authLoading
        || subscriptionLoading
        || (isSubscriber && (pointsLoading || achievementsLoading)),
      pointsSyncError,
    });
  };

  const categoryLinks = () =>
    sortUnlockEntries(
      categories,
      isCategoryLocked,
      (category) => category.unlockPoints,
    ).map((category) => {
      const { id, title, icon, color } = category;
      const CategoryIcon = getCatalogIcon(icon);
      const isLocked = isCategoryLocked(category);
      const lockedLabel = isSubscriber && pointsSyncError
        ? accessText.pointsSyncError
        : isSubscriber && achievementsError
          ? accessText.achievementSyncError
          : getUnlockRequirementText({
            points: category.unlockPoints,
            achievement: category.unlockAchievement,
            isSubscriber,
          }, accessText, achievementTitles) || accessText.plusOnly;
      const accessLoading = authLoading
        || subscriptionLoading
        || (isSubscriber && (pointsLoading || achievementsLoading));
      const active =
        location.pathname === categoryRoutes[id] ||
        (id === "memory" && location.pathname === "/juegos/recreo") ||
        (id === "shapes-colors" && location.pathname === "/juegos/dibujos") ||
        (id === "math" && location.pathname === "/juegos/series-numericas") ||
        (id === "english" && location.pathname === "/juegos/espanol") ||
        (location.pathname === "/" &&
          new URLSearchParams(location.search).get("category") === id);

      return (
        <button
          key={id}
          type="button"
          className={`category-link category-${color}${active ? " active" : ""}${isLocked ? " is-locked" : ""}${accessLoading ? " is-checking" : ""}`}
          disabled={accessLoading}
          aria-label={isLocked ? `${title}: ${lockedLabel}` : title}
          onClick={() => openCategory(id, isLocked)}
        >
          <CategoryIcon aria-hidden="true" />
          <span>{title}</span>
          {isLocked && <Lock className="category-link-lock" aria-hidden="true" />}
        </button>
      );
    });

  const languageAndTheme = (
    <div className="header-tools">
      <Tooltip title={t.theme}>
        <IconButton
          onClick={toggleTheme}
          aria-label={t.theme}
          className="theme-toggle"
        >
          {themeMode === "dark" ? <LightMode /> : <DarkMode />}
        </IconButton>
      </Tooltip>
      <div className="language-selector" aria-label={t.language}>
        <button
          type="button"
          className={language === "es" ? "selected" : ""}
          onClick={() => setLanguage("es")}
          aria-label="Español"
        >
          <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false">
            <rect width="60" height="40" fill="#c60b1e" />
            <rect y="10" width="60" height="20" fill="#ffc400" />
          </svg>
        </button>
        <button
          type="button"
          className={language === "en" ? "selected" : ""}
          onClick={() => setLanguage("en")}
          aria-label="English"
        >
          <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false">
            <rect width="60" height="40" fill="#012169" />
            <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="9" />
            <path d="M0 0 60 40M60 0 0 40" stroke="#c8102e" strokeWidth="4" />
            <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
            <path d="M30 0v40M0 20h60" stroke="#c8102e" strokeWidth="7" />
          </svg>
        </button>
      </div>
    </div>
  );

  const headerActions = (
    <div className="header-actions">
      {isAdmin && (
        <AppButton
          component={Link}
          to="/admin"
          className="header-action-button header-admin-button"
          size="small"
          startIcon={<AdminPanelSettings />}
          onClick={() => setMobileMenuOpen(false)}
        >
          {t.admin}
        </AppButton>
      )}
      {!isSubscriber && (
        <AppButton
          component={Link}
          to="/plus"
          className="header-action-button header-plus-button"
          size="small"
          startIcon={<WorkspacePremium />}
          onClick={() => setMobileMenuOpen(false)}
        >
          {t.subscribe}
        </AppButton>
      )}
      {user ? (
        <div className="header-account">
          {isSubscriber && (
            <span className="header-points" aria-label={`${t.points}: ${points}`}>
              <EmojiEvents aria-hidden="true" />
              {points} {t.points}
            </span>
          )}
          <button
            type="button"
            className="header-user-menu-trigger"
            aria-haspopup="menu"
            aria-expanded={Boolean(accountMenuAnchor)}
            onClick={(event) => setAccountMenuAnchor(event.currentTarget)}
            title={accountName}
          >
            <span>{accountName}</span>
            <ArrowDropDown aria-hidden="true" />
          </button>
        </div>
      ) : (
        <AppButton
          component={Link}
          to="/iniciar-sesion"
          variant="secondary"
          className="header-action-button header-login-button"
          size="small"
          startIcon={<Login />}
          onClick={() => setMobileMenuOpen(false)}
        >
          {t.login}
        </AppButton>
      )}
      {(pointsSyncError || subscriptionError || achievementsError || authActionError) && (
        <Alert className="header-points-error" severity="error" role="alert">
          {authActionError
            ? t.authError
            : subscriptionError
              ? t.subscriptionError
              : pointsSyncError
                ? t.pointsSyncError
                : accessText.achievementSyncError}
        </Alert>
      )}
    </div>
  );

  return (
    <header className="kids-header">
      <Link
        className="brand-button"
        to="/"
        aria-label={t.brand || "EduFan"}
      >
        <img className="header-logo" src={`${process.env.PUBLIC_URL}/edufan-logo.png`} alt="" />
        <span className="brand-text">
          <small>{t.slogan}</small>
        </span>
      </Link>

      <div className="desktop-navigation">
        <nav className="category-navigation" aria-label={t.games}>
          {categoryLinks()}
        </nav>
        {headerActions}
        {languageAndTheme}
      </div>

      <IconButton
        className="mobile-menu-button"
        onClick={() => setMobileMenuOpen(true)}
        aria-label={t.openMenu}
        aria-expanded={mobileMenuOpen}
      >
        <MenuIcon />
      </IconButton>

      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        PaperProps={{ className: "mobile-navigation-drawer" }}
      >
        <div className="mobile-drawer-heading">
          <IconButton
            onClick={() => setMobileMenuOpen(false)}
            aria-label={t.closeMenu}
          >
            <Close />
          </IconButton>
        </div>
        {headerActions}
        <div className="mobile-drawer-tools">{languageAndTheme}</div>
        <nav className="mobile-category-navigation" aria-label={t.games}>
          {categoryLinks(true)}
        </nav>
      </Drawer>
      <Menu
        anchorEl={accountMenuAnchor}
        open={Boolean(accountMenuAnchor)}
        onClose={closeAccountMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{ className: "header-account-menu" }}
      >
        <MenuItem
          component={Link}
          to="/mi-plan"
          onClick={closeAccountMenu}
        >
          <WorkspacePremium aria-hidden="true" />
          {t.myPlan}
        </MenuItem>
        {isSubscriber && (
          <MenuItem
            component={Link}
            to="/mi-progreso"
            onClick={closeAccountMenu}
          >
            <EmojiEvents aria-hidden="true" />
            {t.myProgress}
          </MenuItem>
        )}
        <MenuItem onClick={handleSignOut}>
          <Logout aria-hidden="true" />
          {t.logout}
        </MenuItem>
      </Menu>
      <Dialog
        open={unlockedItems.length > 0}
        onClose={() => setUnlockedItems([])}
        aria-labelledby="unlock-dialog-title"
        aria-describedby="unlock-dialog-description"
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle id="unlock-dialog-title">
          {accessText.unlockDialogTitle}
        </DialogTitle>
        <DialogContent>
          <p id="unlock-dialog-description">{accessText.unlockDialogDescription}</p>
          <ul className="unlock-dialog-list">
            {unlockedItems.map((item) => (
              <li key={item.key}>
                <strong>
                  {item.type === "category"
                    ? accessText.unlockedCategory
                    : accessText.unlockedGame}
                  :
                </strong>{" "}
                {item.title}
              </li>
            ))}
          </ul>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUnlockedItems([])} autoFocus>
            {accessText.closeUnlockDialog}
          </Button>
        </DialogActions>
      </Dialog>
    </header>
  );
}

function getAvailableItems({
  categories,
  games,
  isSubscriber,
  points,
  achievements,
}) {
  const categoryDemos = new Set(
    games
      .filter((game) => game.freeDemoMaxLevel > 0)
      .map((game) => game.category_id),
  );
  const availableCategories = new Map(
    categories
      .filter((category) => canAccessEntry({
        isSubscriber,
        points,
        requiredPoints: category.unlockPoints,
        alternateAchievements: category.unlockAchievement
          ? [category.unlockAchievement]
          : [],
        earnedAchievements: achievements,
        hasDemo: categoryDemos.has(category.id),
      }))
      .map((category) => [category.id, category]),
  );

  return [
    ...Array.from(availableCategories.values()).map((category) => ({
      key: `category:${category.id}`,
      type: "category",
      title: category.title,
    })),
    ...games
      .filter((game) => {
        const category = availableCategories.get(game.category_id);
        return canAccessGameEntry({
          game,
          category,
          categoryHasDemo: categoryDemos.has(game.category_id),
          isSubscriber,
          points,
          earnedAchievements: achievements,
        });
      })
      .map((game) => ({
        key: `game:${game.id}`,
        type: "game",
        title: game.title,
      })),
  ];
}

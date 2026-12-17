import React, { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import "./App.css";
import Footer from "./components/Footer";
import GameAccessRoute from "./components/access/GameAccessRoute";
import Header from "./components/Header";
import UnlockCelebrationModal from "./components/UnlockCelebrationModal";
import Home from "./pages/Home/Home";
import Loading from "./components/ui/Loading";
import { useAuth } from "./context/AuthContext";
import { useLanguage } from "./context/LanguageContext";

const WordCounter = lazy(
  () => import("./games/words/word-counter/WordCounter"),
);
const ScrambledWords = lazy(
  () => import("./games/words/scrambled-words/ScrambledWords"),
);
const FirstWordsGame = lazy(
  () => import("./games/words/first-words/FirstWordsGame"),
);
const StoriesGame = lazy(() => import("./games/stories/stories/StoriesGame"));
const InteractiveStoriesGame = lazy(
  () => import("./games/stories/interactive-stories/InteractiveStoriesGame"),
);
const RiddlesGame = lazy(
  () => import("./games/riddles/riddles/RiddlesGame"),
);
const TongueTwisters = lazy(
  () => import("./games/tongue-twisters/tongue-twisters/TongueTwisters"),
);
const MathGame = lazy(
  () => import("./games/math/addition-subtraction/MathGame"),
);
const NumberSeriesGame = lazy(
  () => import("./games/math/number-series/NumberSeriesGame"),
);
const NumberTracingGame = lazy(
  () => import("./games/tracing/NumberTracingGame"),
);
const LetterTracingGame = lazy(
  () => import("./games/tracing/LetterTracingGame"),
);
const MultiplicationDivisionGame = lazy(
  () => import("./games/math/multiplication-division/MultiplicationDivisionGame"),
);
const PuzzleGame = lazy(() => import("./games/puzzles/puzzles/PuzzleGame"));
const DrawingGame = lazy(
  () => import("./games/shapes-colors/shapes-colors/DrawingGame"),
);
const SongsGame = lazy(() => import("./games/art-music/songs/SongsGame"));
const ArtMusicQuiz = lazy(
  () => import("./games/art-music/art-music/ArtMusicQuiz"),
);
const ScienceGame = lazy(
  () => import("./games/science/science/ScienceGame"),
);
const WorldHistoryGame = lazy(
  () => import("./games/world-history/world-history/WorldHistoryGame"),
);
const EnglishGame = lazy(
  () => import("./games/languages/english/EnglishGame"),
);
const SpanishGame = lazy(
  () => import("./games/languages/spanish/SpanishGame"),
);
const PlayGame = lazy(() => import("./games/memory/memory/PlayGame"));
const PlusPage = lazy(() => import("./pages/Plus/PlusPage"));
const MyPlanPage = lazy(() => import("./pages/MyPlan/MyPlanPage"));
const AdminPage = lazy(() => import("./pages/Admin/AdminPage"));
const ProgressPage = lazy(() => import("./pages/Progress/ProgressPage"));
const LoginPage = lazy(() => import("./pages/Login/LoginPage"));
const RegisterPage = lazy(() => import("./pages/Register/RegisterPage"));
const LegalPage = lazy(() => import("./pages/Legal/LegalPage"));
const PasswordRecoveryPage = lazy(
  () => import("./pages/PasswordRecovery/PasswordRecoveryPage"),
);

function lazyPage(Component) {
  return (
    <Suspense
      fallback={
        <Box className="route-loading">
          <Loading />
        </Box>
      }
    >
      <Component />
    </Suspense>
  );
}

function AdminRoute() {
  const { loading, user, isAdmin, adminRoleLoading, adminRoleError } = useAuth();
  const { translations } = useLanguage();
  const t = translations.adminPage || {};

  if (loading || adminRoleLoading) {
    return <Loading message={t.loading} />;
  }
  if (!user || !isAdmin) {
    return (
      <main className="route-message">
        <Alert severity={adminRoleError ? "error" : "warning"} role="alert">
          {adminRoleError ? t.roleError : t.accessDenied}
        </Alert>
      </main>
    );
  }
  return lazyPage(AdminPage);
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <UnlockCelebrationModal />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/juegos/contador-palabras"
            element={<GameAccessRoute gameId="word-counter" Component={WordCounter} />}
          />
          <Route
            path="/juegos/palabras-revueltas"
            element={<GameAccessRoute gameId="scrambled-words" Component={ScrambledWords} />}
          />
          <Route
            path="/juegos/primeras-palabras"
            element={<GameAccessRoute gameId="first-words" Component={FirstWordsGame} />}
          />
          <Route
            path="/juegos/recorrido-letras"
            element={<GameAccessRoute gameId="letter-tracing" Component={LetterTracingGame} />}
          />
          <Route
            path="/juegos/cuentos"
            element={<GameAccessRoute gameId="stories" Component={StoriesGame} />}
          />
          <Route
            path="/juegos/aventuras-interactivas"
            element={<GameAccessRoute gameId="interactive-stories" Component={InteractiveStoriesGame} />}
          />
          <Route
            path="/juegos/adivinanzas"
            element={<GameAccessRoute gameId="riddles" Component={RiddlesGame} />}
          />
          <Route
            path="/juegos/trabalenguas"
            element={<GameAccessRoute gameId="tongue-twisters" Component={TongueTwisters} />}
          />
          <Route
            path="/juegos/matematicas"
            element={<GameAccessRoute gameId="math-addition" Component={MathGame} />}
          />
          <Route
            path="/juegos/series-numericas"
            element={<GameAccessRoute gameId="number-series" Component={NumberSeriesGame} />}
          />
          <Route
            path="/juegos/recorrido-numeros"
            element={<GameAccessRoute gameId="number-tracing" Component={NumberTracingGame} />}
          />
          <Route
            path="/juegos/multiplicacion-division"
            element={<GameAccessRoute gameId="math-multiplication-division" Component={MultiplicationDivisionGame} />}
          />
          <Route
            path="/juegos/rompecabezas"
            element={<GameAccessRoute gameId="puzzles" Component={PuzzleGame} />}
          />
          <Route
            path="/juegos/puzzle-encastre"
            element={<GameAccessRoute gameId="puzzles" Component={PuzzleGame} />}
          />
          <Route
            path="/juegos/completar-imagen"
            element={<GameAccessRoute gameId="puzzles" Component={PuzzleGame} />}
          />
          <Route
            path="/juegos/siluetas"
            element={<GameAccessRoute gameId="puzzles" Component={PuzzleGame} />}
          />
          <Route
            path="/juegos/figuras-colores"
            element={<GameAccessRoute gameId="shapes-colors" Component={DrawingGame} />}
          />
          <Route
            path="/juegos/dibujos"
            element={<GameAccessRoute gameId="shapes-colors" Component={DrawingGame} />}
          />
          <Route
            path="/juegos/canciones"
            element={<GameAccessRoute gameId="songs" Component={SongsGame} />}
          />
          <Route
            path="/juegos/arte-musica"
            element={<GameAccessRoute gameId="art-music-quiz" Component={ArtMusicQuiz} />}
          />
          <Route
            path="/juegos/ciencia"
            element={<GameAccessRoute gameId="science" Component={ScienceGame} />}
          />
          <Route
            path="/juegos/historia-mundial"
            element={<GameAccessRoute gameId="world-history" Component={WorldHistoryGame} />}
          />
          <Route
            path="/juegos/ingles"
            element={<GameAccessRoute gameId="english" Component={EnglishGame} />}
          />
          <Route
            path="/juegos/espanol"
            element={<GameAccessRoute gameId="spanish" Component={SpanishGame} />}
          />
          <Route
            path="/juegos/memoria"
            element={<GameAccessRoute gameId="memory" Component={PlayGame} />}
          />
          <Route
            path="/juegos/recreo"
            element={<GameAccessRoute gameId="memory" Component={PlayGame} />}
          />
          <Route
            path="/mi-progreso"
            element={
              <GameAccessRoute
                requireSubscription
                Component={ProgressPage}
              />
            }
          />
          <Route path="/plus" element={lazyPage(PlusPage)} />
          <Route path="/mi-plan" element={lazyPage(MyPlanPage)} />
          <Route path="/admin" element={<AdminRoute />} />
          <Route path="/iniciar-sesion" element={lazyPage(LoginPage)} />
          <Route path="/registrarse" element={lazyPage(RegisterPage)} />
          <Route
            path="/recuperar-contrasena"
            element={lazyPage(PasswordRecoveryPage)}
          />
          <Route
            path="/restablecer-contrasena"
            element={lazyPage(PasswordRecoveryPage)}
          />
          <Route path="/terminos-y-condiciones" element={lazyPage(LegalPage)} />
          <Route path="/politica-de-privacidad" element={lazyPage(LegalPage)} />
          <Route path="/terminos-de-pago" element={lazyPage(LegalPage)} />
          <Route path="/preguntas-frecuentes" element={lazyPage(LegalPage)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

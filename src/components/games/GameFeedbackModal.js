import React from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useLanguage } from "../../context/LanguageContext";
import "./GameFeedbackModal.css";

export default function GameFeedbackModal({
  open,
  severity = "success",
  title,
  message,
  messageSeverity = severity,
  actionLabel,
  actionDisabled = false,
  onClose,
  onAction,
}) {
  const { translations } = useLanguage();
  const isCelebration = severity === "success";
  const showMessage = message && message !== title;
  const handleClose = () => {
    if (!actionDisabled && onClose) onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      disableEscapeKeyDown={actionDisabled}
      fullWidth
      maxWidth="sm"
      aria-labelledby="game-feedback-title"
      className="modal-feedback"
      PaperProps={{
        className: "game-feedback-paper",
      }}
    >
      {isCelebration && (
        <div className="game-feedback-confetti" aria-hidden="true">
          {Array.from({ length: 30 }, (_, index) => (
            <span
              key={index}
              style={{
                "--i": index,
                left: `${(index * 37 + 11) % 100}%`,
              }}
            />
          ))}
        </div>
      )}

      <DialogTitle id="game-feedback-title" className="game-feedback-title">
        {title}

        <IconButton
          onClick={handleClose}
          disabled={actionDisabled}
          aria-label={translations.gameFeedback?.close || "Close"}
          className="game-feedback-close"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {showMessage && (
        <DialogContent className="game-feedback-content">
          <Alert severity={messageSeverity}>{message}</Alert>
        </DialogContent>
      )}

      <DialogActions className="game-feedback-actions">
        <Button
          variant="contained"
          onClick={onAction || handleClose}
          disabled={actionDisabled}
          className="game-feedback-button"
        >
          {actionLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

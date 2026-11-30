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
import "./GameFeedbackModal.css";

export default function GameFeedbackModal({
  open,
  severity = "success",
  title,
  message,
  actionLabel,
  onClose,
  onAction,
}) {
  const isCelebration = severity === "success";
  const showMessage = message && message !== title;

  return (
    <Dialog
      open={open}
      onClose={onClose}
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
          onClick={onClose}
          aria-label="Cerrar"
          className="game-feedback-close"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {showMessage && (
        <DialogContent className="game-feedback-content">
          <Alert severity={severity}>{message}</Alert>
        </DialogContent>
      )}

      <DialogActions className="game-feedback-actions">
        <Button
          variant="contained"
          onClick={onAction || onClose}
          className="game-feedback-button"
        >
          {actionLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

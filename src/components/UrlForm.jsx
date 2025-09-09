import React, { useState } from "react";
import { TextField, Button, Alert, Stack } from "@mui/material";
import { logEvent } from "./LoggerMiddleware";

const UrlForm = ({ onAddUrl }) => {
  const [longUrl, setLongUrl] = useState("");
  const [validity, setValidity] = useState(30);
  const [shortCode, setShortCode] = useState("");
  const [error, setError] = useState("");

  // URL validation regex
  const validateUrl = (url) => {
    const pattern = new RegExp(
      "^(https?:\\/\\/)?" + // protocol
        "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
        "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
        "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
        "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
        "(\\#[-a-z\\d_]*)?$",
      "i"
    );
    return !!pattern.test(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // URL validation
    if (!validateUrl(longUrl)) {
      setError("Invalid URL format");
      logEvent("ERROR", "Invalid URL format");
      return;
    }

    // Validity validation
    if (isNaN(validity) || validity <= 0) {
      setError("Validity must be a positive number");
      logEvent("ERROR", "Invalid validity");
      return;
    }

    // Build new shortened URL object
    const newUrl = {
      id: Date.now(),
      longUrl,
      shortCode: shortCode || Math.random().toString(36).substring(2, 7),
      expiry: Date.now() + validity * 60 * 1000,
      clicks: 0,
    };

    // Add to parent state
    onAddUrl(newUrl);
    logEvent("SUCCESS", `New URL added: ${newUrl.shortCode}`);

    // Reset form
    setLongUrl("");
    setShortCode("");
    setValidity(30);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          label="Enter Long URL"
          variant="outlined"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          required
        />

        <TextField
          label="Validity (minutes)"
          type="number"
          variant="outlined"
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
        />

        <TextField
          label="Custom Short Code (optional)"
          variant="outlined"
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value)}
        />

        <Button variant="contained" type="submit">
          Shorten URL
        </Button>
      </Stack>
    </form>
  );
};

export default UrlForm;   // ✅ Correct default export

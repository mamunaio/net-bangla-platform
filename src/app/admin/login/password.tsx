"use client";

import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useState } from "react";

export function PasswordField() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="admin-password">
      <LockKeyhole size={17} aria-hidden="true" />
      <input id="admin-password" name="password" type={visible ? "text" : "password"} autoComplete="current-password" required maxLength={512} />
      <button type="button" className="admin-icon-button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}

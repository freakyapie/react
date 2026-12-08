import { useState } from "react";
import "./UserStatus.css";
import type { LoginCredentials } from "../Types";

interface RegisterProps {
  register(credentials: LoginCredentials): Promise<boolean>;
  login(credentials: LoginCredentials): Promise<boolean>;
  logout(): Promise<void>;
  token: string | null;
  error: string | null; 
};

export default function UserStatus({ register, login, logout, token, error }: RegisterProps) {
  const [usernameValue, setUsernameValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");

  return (
    <>
    <p>{token ? "User online" : "User offline"}</p>
    <div className="settings-container">
      <h2>Account Settings</h2>

      <div className="settings-form">
        <input
          id="username"
          placeholder="Username"
          value={usernameValue}
          onChange={(e) => setUsernameValue(e.target.value)}
        />

        <input
          id="password"
          type="password"
          placeholder="Password"
          value={passwordValue}
          onChange={(e) => setPasswordValue(e.target.value)}
        />

        <div className="settings-buttons">
          <button id="register"
          onClick={() => register({
            username: usernameValue,
            password: passwordValue
          })}
          >Register</button>
          <button id="login"
          onClick={() => login({
            username: usernameValue,
            password: passwordValue
          })}
          >Login</button>
          <button className="settings-buttons"
          onClick={() => logout()}
          >Logout</button>
        </div>
      </div>
    </div>
    {error && <p>{error}</p>}
    </>
  );
}

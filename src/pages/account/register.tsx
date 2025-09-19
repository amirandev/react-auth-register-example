import { useState } from "react";
import AuthLayout from "../../layouts/authLayout";
import API from "../../helpers/config";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const [message, setMessage] = useState("");
  const [alertColor, setAlertColor] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let body: any = {
      "name": username,
      "email": email,
      "password": password,
      "c_password": repeatPassword
    };

    if (password !== repeatPassword) {
      setMessage("Passwords do not match");
      return;
    }


    fetch(`${API}/api/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(body),
    })
    .then(response => response.json())
    .then((response) => {
        setAlertColor(response.success ? 'green' : 'red');
        setMessage(response.message);

        console.log(response.data.token);


        if(response.status){
          setUsername('');
          setEmail('');
          setPassword('');
          setRepeatPassword('');
        }

    });

  };

  return (
    <AuthLayout>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Register</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text" placeholder="Username" value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="email" placeholder="Email" value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <input
            type="password" placeholder="Repeat Password" value={repeatPassword}
            onChange={(e) => setRepeatPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Register</button>
      </form>

      {message && <div className="alert-element" style={{ background: alertColor }}>
        {message}
      </div>}

    </AuthLayout>
  );
}

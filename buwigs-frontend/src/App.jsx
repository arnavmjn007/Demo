import "./App.css";

export default function App() {
  return (
    <div className="page">
      <div className="form-wrap">
        <div className="card header-card">
          <h1>Buwigs Design Frontend</h1>
          <p>This is the design link you have to replicate in react:</p>
          <span>
            https://www.figma.com/design/RHhQcS2J6cjL1G7MXWepEd/Jm-store?node-id=0-1&t=URu0pkgSMuXKYD6a-1
          </span>
        </div>

        <div className="card">
          <label>Your Name:</label>
          <input type="text" placeholder="Your answer" />
        </div>

        <div className="card">
          <label>Email:</label>
          <input type="text" placeholder="Your answer" />
        </div>

        <div className="card">
          <label>Your application link:</label>
          <input type="text" placeholder="Your answer" />
        </div>
      </div>
    </div>
  );
}

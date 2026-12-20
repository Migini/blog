import { FormEvent, useState } from "react";
import { ArrowIcon } from "./icons";

type FieldErrors = {
  name?: string;
  email?: string;
  password?: string;
};

const SignupArt = () => (
  <div className="signup-art" aria-hidden="true">
    <div className="signup-arch">
      <div className="signup-sun" />
      <div className="signup-horizon" />
      <span className="signup-ripple signup-ripple--one" />
      <span className="signup-ripple signup-ripple--two" />
      <span className="signup-ripple signup-ripple--three" />
    </div>
  </div>
);

export default function Signup() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [joined, setJoined] = useState("");
  const [altNote, setAltNote] = useState("");

  const clearError = (field: keyof FieldErrors) =>
    setErrors((previous) => ({ ...previous, [field]: undefined }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const next: FieldErrors = {};
    if (!name) next.name = "Please tell us what to call you.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Use at least 8 characters.";

    setErrors(next);
    if (Object.keys(next).length) return;
    setJoined(name);
  };

  return (
    <main className="signup">
      <aside className="signup-aside">
        <a href="#/" className="wordmark" aria-label="Morrow home">
          MORROW
        </a>
        <SignupArt />
        <div>
          <blockquote className="signup-quote">
            “A good story arrives slowly,
            <br />
            like light across the <em>water</em>.”
          </blockquote>
          <p className="signup-cite">Letters from Morrow · Est. 2017</p>
        </div>
      </aside>

      <section className="signup-panel" aria-labelledby="signup-title">
        <a href="#/" className="signup-back">
          <ArrowIcon /> Back to the journal
        </a>

        <div className="signup-body">
          {joined ? (
            <div className="signup-success" role="status">
              <p className="section-label">You're on the list</p>
              <h1 id="signup-title">
                Welcome
                <br />
                <em>aboard</em>, {joined}.
              </h1>
              <p className="signup-lede">
                A letter is already on its way. Expect stories from the road, slowly and
                occasionally — never all at once.
              </p>
              <a href="#/" className="signup-submit signup-submit--center">
                Back to the journal
              </a>
            </div>
          ) : (
            <>
              <p className="section-label">Join the journal</p>
              <h1 id="signup-title">
                Create an
                <br />
                <em>account</em>.
              </h1>
              <p className="signup-lede">
                Save the stories you love and receive our letters from the road. It takes a moment.
              </p>

              <form className="signup-form" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label className="field-label" htmlFor="signup-name">
                    First name
                  </label>
                  <input
                    id="signup-name"
                    name="name"
                    className="field-input"
                    type="text"
                    autoComplete="given-name"
                    placeholder="How should we address you?"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "signup-name-error" : undefined}
                    onChange={() => clearError("name")}
                  />
                  {errors.name && (
                    <p className="field-error" id="signup-name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="signup-email">
                    Email address
                  </label>
                  <input
                    id="signup-email"
                    name="email"
                    className="field-input"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "signup-email-error" : undefined}
                    onChange={() => clearError("email")}
                  />
                  {errors.email && (
                    <p className="field-error" id="signup-email-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="signup-password">
                    Password
                  </label>
                  <div className="field-row">
                    <input
                      id="signup-password"
                      name="password"
                      className="field-input"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={errors.password ? "signup-password-error" : undefined}
                      onChange={() => clearError("password")}
                    />
                    <button
                      type="button"
                      className="field-toggle"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((visible) => !visible)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="field-error" id="signup-password-error">
                      {errors.password}
                    </p>
                  )}
                </div>

                <label className="signup-check">
                  <input type="checkbox" name="letters" defaultChecked />
                  <span>
                    Send me Letters from Morrow — occasional notes, new stories, and things worth
                    your time.
                  </span>
                </label>

                <button type="submit" className="signup-submit">
                  Create account
                  <ArrowIcon />
                </button>
              </form>

              <p className="signup-alt">
                Already a member?{" "}
                <button
                  type="button"
                  onClick={() =>
                    setAltNote("Member sign-in is coming soon — the journal is still in preview.")
                  }
                >
                  Sign in
                </button>
              </p>
              <p className="form-notice signup-alt-note" aria-live="polite">
                {altNote}
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

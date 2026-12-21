export default function RegistrationPlaceholder() {
  return (
    <section className="glass-register" aria-labelledby="registration-title">
      <div className="glass-register__eyebrow">
        <span className="glass-register__status" />
        POSPOLITE ACCOUNT / 01
      </div>

      <div className="glass-register__body">
        <div className="glass-register__heading">
          <p className="glass-register__overline">WELCOME TO THE VOID</p>
          <h1 id="registration-title">Create your<br /><span>account.</span></h1>
          <p className="glass-register__description">
            A new space for your digital identity.
          </p>
        </div>

        <form className="glass-register__form">
          <label className="glass-register__field">
            <span>USERNAME</span>
            <input name="username" type="text" autoComplete="username" placeholder="your_username" />
          </label>
          <label className="glass-register__field">
            <span>EMAIL ADDRESS</span>
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
          </label>
          <label className="glass-register__field">
            <span>PASSWORD</span>
            <input name="password" type="password" autoComplete="new-password" placeholder="Create a password" />
          </label>
          <label className="glass-register__field">
            <span>CONFIRM PASSWORD</span>
            <input name="confirmPassword" type="password" autoComplete="new-password" placeholder="Repeat your password" />
          </label>
          <button className="glass-register__submit" type="button">
            CREATE ACCOUNT <span aria-hidden="true">↗</span>
          </button>
        </form>
      </div>

      <div className="glass-register__bottom">
        <p className="glass-register__login">
          Already have an account? <a href="/login">Sign in</a>
        </p>
        <div className="glass-register__footer">
          <span>SECURE ACCESS</span>
          <span>POSPOLITE © 2026</span>
        </div>
      </div>
    </section>
  );
}

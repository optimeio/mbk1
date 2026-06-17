import './Register.css';

function Register() {
  return (
    <section className="register-section" id="register">
      <h2 className="register-title">Choose your registration type</h2>
      <div className="register-cards">
        <div className="register-card">
          <h3>Student Register</h3>
          <p>Create your student profile for training batches, certification flow, and placement pipeline.</p>
          <a href="#" className="register-btn">Register as Student</a>
        </div>
        <div className="register-card">
          <h3>Trainer Register</h3>
          <p>Join as a trainer and manage sessions, attendance, and skill development delivery.</p>
          <a href="#" className="register-btn">Register as Trainer</a>
        </div>
        <div className="register-card">
          <h3>Company Register</h3>
          <p>Register your company to manage hiring pipelines and business partner access.</p>
          <a href="#" className="register-btn">Register Company</a>
        </div>
      </div>
    </section>
  );
}

export default Register;

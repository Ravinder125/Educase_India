import { Link } from "react-router-dom";
import Button from "../components/forms/Button";
import { Layout } from "../components/Layout/Layout";

const Landing = () => {
  return (
    <Layout>
      <section className="landing">
        <div className="landing-container">
          <div className="hero"></div>

          <div className="landing-content">
            <h2 className="landing-title">Welcome to PopX</h2>
            <p className="landing-desc">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit,
            </p>

            <div className="landing-btn">
              <Button variant="submit">
                <Link to="/signup">Create Account</Link>
              </Button>
              <Button variant="normal">
                <Link to="/login">Already Registered? Login</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Landing;

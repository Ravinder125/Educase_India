import { useEffect, useState } from "react";
import Button from "../../components/forms/Button";
import Input from "../../components/forms/Input";
import { Layout } from "../../components/Layout/Layout";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isButtonDisable, seIsButtonDisable] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  useEffect(() => {
    if (email || password) {
      seIsButtonDisable(false);
    } else {
      seIsButtonDisable(true);
    }
  }, [email, password]);

  return (
    <Layout>
      <section className="auth">
        <div className="auth-container">
          <h2 className="auth-title">Signin to your PopX account</h2>
          <p className="auth-desc">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit,
          </p>

          <form onSubmit={handleSubmit}>
            <Input
              label="Email Address"
              placeholder="Enter Email Address"
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Password"
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button isDisable={isButtonDisable} variant="submit">
              Login
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Login;

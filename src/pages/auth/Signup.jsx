import { useEffect, useState } from "react";
import Button from "../../components/forms/Button";
import Input from "../../components/forms/Input";
import { Layout } from "../../components/Layout/Layout";
import Radio from "../../components/forms/Radio";
import { useNavigate } from "react-router-dom";

export const SignupFormData = {
  email: "",
  password: "",
  telNum: 0,
  fullName: "",
  CompanyName: "",
  isAgency: true,
};

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(SignupFormData);
  const [isButtonDisable, seIsButtonDisable] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/Login");
  };

  const handleInputChange = (e) => {
    const { name } = e.target;
    let value = e.target.value;

    if (!isNaN(Number(value))) {
      value = Number(value);
    }

    if (name === "isAgency") {
      const id = e.target.id;
      value = id === "no" ? false : true;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (Object.values(formData).some(Boolean)) {
      seIsButtonDisable(false);
    } else {
      seIsButtonDisable(true);
    }
  }, [
    formData.fullName,
    formData.email,
    formData.CompanyName,
    formData.fullName,
    formData.password,
    formData.telNum,
  ]);

  return (
    <Layout>
      <section className="auth signup">
        <div className="auth-container">
          <h2 className="auth-title">Sign up to your PopX account</h2>

          <form onSubmit={handleSubmit}>
            <Input
              label="Email Address"
              name="email"
              placeholder="Enter Email Address"
              onChange={(e) => handleInputChange(e)}
            />
            <Input
              label="Password"
              name="password"
              placeholder="Enter Password"
              onChange={(e) => handleInputChange(e)}
            />
            <Input
              label="Phone number"
              name="telNum"
              placeholder="Enter Phone number"
              onChange={(e) => handleInputChange(e)}
            />
            <Input
              label="Company name"
              name="companyName"
              placeholder="Enter Company name"
              onChange={(e) => handleInputChange(e)}
            />
            <Radio
              label="Are you an Agency"
              name="isAgency"
              value={formData.isAgency}
              onChange={(e) => handleInputChange(e)}
            />

            <Button isDisable={isButtonDisable} variant="submit">
              Signup
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Signup;

import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./RegistrationForm.css";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    rePassword: "",
    birthPlace: "",
    birthDate: null,
  });

  const [submittedData, setSubmittedData] = useState({
    username: "Not submitted yet",
    email: "Not submitted yet",
    password: "Not submitted yet",
    rePassword: "Not submitted yet",
    birthPlace: "Not submitted yet",
    birthDate: "Not submitted yet",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case "username":
        if (!value) newErrors.username = "Username is required";
        else if (value.length < 5)
          newErrors.username = "Min 5 characters";
        else delete newErrors.username;
        break;

      case "email":
        if (!value) newErrors.email = "Email required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          newErrors.email = "Invalid email";
        else delete newErrors.email;
        break;

      case "password":
        if (!value) newErrors.password = "Password required";
        else if (value.length < 8)
          newErrors.password = "Min 8 characters";
        else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(value))
          newErrors.password =
            "Must contain uppercase, lowercase, number & symbol";
        else delete newErrors.password;
        break;

      case "rePassword":
        if (!value) newErrors.rePassword = "Please re-enter password";
        else if (value !== formData.password)
          newErrors.rePassword = "Passwords do not match";
        else delete newErrors.rePassword;
        break;

      case "birthPlace":
        if (!value) newErrors.birthPlace = "Birthplace required";
        else delete newErrors.birthPlace;
        break;

      case "birthDate":
        if (!value) newErrors.birthDate = "Birth date required";
        else {
          const today = new Date();
          const minDate = new Date(
            today.getFullYear() - 5, // minimal umur 5 tahun ✅
            today.getMonth(),
            today.getDate()
          );
          if (value > minDate) {
            newErrors.birthDate = "Minimum age is 5 years old";
          } else {
            delete newErrors.birthDate;
          }
        }
        break;

      default:
        break;
    }
    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validate(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    Object.keys(formData).forEach((key) =>
      validate(key, formData[key])
    );

    if (
      Object.keys(errors).length === 0 &&
      Object.values(formData).every(Boolean)
    ) {
      setSubmittedData({
        ...formData,
        birthDate: formData.birthDate.toLocaleDateString("id-ID"),
      });
      setIsSubmitted(true);

      setTimeout(() => {
        setFormData({
          username: "",
          email: "",
          password: "",
          rePassword: "",
          birthPlace: "",
          birthDate: null,
        });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  const handleClear = () => {
    setFormData({
      username: "",
      email: "",
      password: "",
      rePassword: "",
      birthPlace: "",
      birthDate: null,
    });
    setSubmittedData({
      username: "Not submitted yet",
      email: "Not submitted yet",
      password: "Not submitted yet",
      rePassword: "Not submitted yet",
      birthPlace: "Not submitted yet",
      birthDate: "Not submitted yet",
    });
    setErrors({});
  };

  const fields = [
    { key: "username", label: "Username", icon: "bi bi-person" },
    { key: "email", label: "Email", icon: "bi bi-envelope" },
    { key: "password", label: "Password", icon: "bi bi-lock" },
    { key: "rePassword", label: "Re-Password", icon: "bi bi-lock-fill" },
    { key: "birthPlace", label: "Tempat Lahir", icon: "bi bi-geo-alt" },
    { key: "birthDate", label: "Tanggal Lahir", icon: "" },
  ];

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">
        Welcome to the Registration Page
      </h1>

      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white text-center">
          <h3>Registration</h3>
        </div>

        <div className="card-body">
          <div className="row">
            {/* Registration Form */}
            <div className="col-md-6">
              <div className="card p-3 shadow-sm">
                <h4 className="text-center mb-4">Registration Form</h4>

                <form onSubmit={handleSubmit}>
                  {fields.map(({ key, label, icon }) => (
                    <div className="mb-3" key={key}>
                      <div className="row align-items-center">
                        <label className="col-4 col-form-label">{label}</label>

                        <div className="col-8">
                          <div className="input-group">

                            {/* ✅ DatePicker khusus */}
                            {key === "birthDate" ? (
                              <div className="input-group">
                                <DatePicker
                                  selected={formData.birthDate}
                                  onChange={(date) => {
                                    setFormData({ ...formData, birthDate: date });
                                    validate("birthDate", date);
                                  }}
                                  placeholderText="dd/mm/yyyy"
                                  className={`form-control ${errors.birthDate ? "is-invalid" : ""}`}
                                  maxDate={new Date()}
                                  dateFormat="dd/MM/yyyy"
                                />
                                {/* <span className="input-group-text">
                                  <i className="bi bi-calendar"></i>
                                </span> */}
                              </div>
                            ) : (
                              <>
                                <span className="input-group-text">
                                  <i className={icon}></i>
                                </span>
                                <input
                                  type={
                                    key === "password" || key === "rePassword"
                                      ? "password"
                                      : "text"
                                  }
                                  className={`form-control ${errors[key] ? "is-invalid" : ""}`}
                                  name={key}
                                  value={formData[key]}
                                  onChange={handleChange}
                                />
                              </>
                            )}
                          </div>

                          {errors[key] && (
                            <div className="text-danger small mt-1">
                              {errors[key]}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isSubmitted && (
                    <div className="alert alert-success text-center mt-3">
                      ✅ Registration Successful!
                    </div>
                  )}

                  <button className="btn btn-primary w-100 mt-3" type="submit">
                    Register
                  </button>
                </form>
              </div>
            </div>

            {/* Submitted Data */}
            <div className="col-md-6">
              <div className="card p-3 shadow-sm h-100">
                <h4 className="text-center mb-3">Submitted Data</h4>
                {Object.keys(submittedData).map((key) => (
                  <p key={key}>
                    <strong>{key.replace(/([A-Z])/g, " $1")}:</strong>{" "}
                    <span
                      className={
                        submittedData[key] === "Not submitted yet"
                          ? "text-danger"
                          : "text-dark"
                      }
                    >
                      {submittedData[key]}
                    </span>
                  </p>
                ))}
                <button
                  className="btn btn-danger w-100 mt-4"
                  onClick={handleClear}
                >
                  Clear
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;

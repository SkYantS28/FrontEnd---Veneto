import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Register_estrutura.css";

export default function Register() {
  const [formData, setFormData] = useState({
    nomeCompleto: "",
    cpfCnpj: "",
    email: "",
    senha: "",
    lembrarDeMim: false,
  });
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const emailArmazenado = localStorage.getItem("email");
    const lembrarDeMimArmazenado = localStorage.getItem("lembrarDeMim");
    
    if (emailArmazenado && lembrarDeMimArmazenado === "true") {
      setFormData((prevData) => ({
        ...prevData,
        email: emailArmazenado,
        lembrarDeMim: true,
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prevData) => {
      // Se checkbox foi desmarcado → limpar email também
      if (name === "lembrarDeMim" && !checked) {
        return {
          ...prevData,
          lembrarDeMim: false,
          email: ""
        };
      }

      return {
        ...prevData,
        [name]: type === "checkbox" ? checked : value
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.senha) {
      alert("Por favor, preencha todos os campos.");
      return;
    }
    
    if (formData.lembrarDeMim) {
      localStorage.setItem("email", formData.email);
      localStorage.setItem("lembrarDeMim", "true");
    } else {
      localStorage.removeItem("email");
      localStorage.removeItem("lembrarDeMim");
    }
    
    alert("Cadastro realizado com sucesso!");
    navigate("/login");
  };

  return (
    <div className="papel-parede">
      <div className="logo-login">
        <img
          src="/img/logo_erased.png"
          alt="Veneto Logo"
        />
      </div>

      <div className="formulario">
        <form onSubmit={handleSubmit}>
          <label htmlFor="nomeCompleto">
            <b> Nome completo </b>
          </label>
          <input
            id="nomeCompleto"
            type="text"
            placeholder="Digite seu nome completo"
            name="nomeCompleto"
            required
            value={formData.nomeCompleto}
            onChange={handleChange}
          />

          <label htmlFor="cpfCnpj">
            <b> CPF/CNPJ </b>
          </label>
          <input
            id="cpfCnpj"
            type="text"
            placeholder="Digite seu CPF ou CNPJ"
            name="cpfCnpj"
            required
            value={formData.cpfCnpj}
            onChange={handleChange}
          />

          <label htmlFor="email">
            <b> E-mail </b>
          </label>
          <input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
          />

          <label htmlFor="senha">
            <b> Senha </b>
          </label>
          <div className="container-senha">
            <input
              id="senha"
              type={mostrarSenha ? "text" : "password"}
              placeholder="Digite sua senha"
              name="senha"
              required
              value={formData.senha}
              onChange={handleChange}
              autoComplete="current-password"
            />

            <button
              type="button"
              className="botao-olho"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              title={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
            >
              <i className={mostrarSenha ? "fas fa-eye" : "fas fa-eye-slash"}></i>
            </button>
          </div>

          <div className="lembrar-de-mim">
            <input
              type="checkbox"
              id="lembrarDeMim"
              name="lembrarDeMim"
              checked={formData.lembrarDeMim}
              onChange={handleChange}
            />
            <label htmlFor="lembrarDeMim">
              Lembrar de mim 
            </label>
          </div>

          <button className="botao-cadastro" type="submit">
            Cadastrar
          </button>
        </form>
      </div>
    </div>
  );
}
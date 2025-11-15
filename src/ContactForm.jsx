import React, { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "El nombre es obligatorio.";
    }

    if (!form.email.trim()) {
      newErrors.email = "El correo es obligatorio.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "El correo no tiene un formato válido.";
    }

    if (!form.message.trim()) {
      newErrors.message = "El mensaje no puede estar vacío.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validate();
    if (!isValid) return;

    // Simulación de envío de datos
    console.log("Datos enviados:", form);

    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  const isFormValid =
    form.name.trim() &&
    form.email.trim() &&
    form.message.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="w-full max-w-md bg-slate-800 rounded-xl shadow-lg p-8 text-slate-100">
        <h1 className="text-2xl font-bold mb-2 text-center">
          Contacta a Carlos
        </h1>
        <p className="text-sm text-slate-400 mb-6 text-center">
          Cuéntame sobre tu proyecto y te responderé lo antes posible.
        </p>

        {/* Alerta de éxito */}
        {sent && (
          <div className="mb-4 rounded-lg border border-emerald-500 bg-emerald-100/10 text-emerald-300 px-4 py-3 text-sm">
            ¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.
          </div>
        )}

        {/* Alerta de errores generales */}
        {Object.keys(errors).length > 0 && !sent && (
          <div className="mb-4 rounded-lg border border-red-500 bg-red-100/10 text-red-300 px-4 py-3 text-sm">
            Por favor revisa los campos marcados en rojo.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Nombre */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm mb-1">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className={`w-full rounded-lg border px-3 py-2 bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-sky-500 ${
                errors.name ? "border-red-500" : "border-slate-600"
              }`}
              placeholder="Tu nombre completo"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-400">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm mb-1">
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full rounded-lg border px-3 py-2 bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-sky-500 ${
                errors.email ? "border-red-500" : "border-slate-600"
              }`}
              placeholder="tucorreo@ejemplo.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">{errors.email}</p>
            )}
          </div>

          {/* Mensaje */}
          <div className="mb-6">
            <label htmlFor="message" className="block text-sm mb-1">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              className={`w-full rounded-lg border px-3 py-2 bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-sky-500 resize-none ${
                errors.message ? "border-red-500" : "border-slate-600"
              }`}
              placeholder="Describe brevemente tu proyecto o idea…"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-400">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Enviar mensaje
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;

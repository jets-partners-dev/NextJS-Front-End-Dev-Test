"use client";
import { useState } from "react";
import { Instagram, Linkedin } from "lucide-react";
import { INITIAL_FORM_DATA, SOCIAL_LINKS } from "@/constants/contact";
import { validateForm } from "@/utils/contactValidation";
import { FormData, FormErrors } from "@/types/contact";
import AnimatedTitle from "./AnimatedTitle";

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [captchaChecked, setCaptchaChecked] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name as keyof FormErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const handleCaptchaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCaptchaChecked(e.target.checked);
    if (e.target.checked && errors.captcha) {
      setErrors({ ...errors, captcha: undefined });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(false);
    const validationErrors = validateForm(formData, captchaChecked);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    console.log("Form submitted:", formData);
    setSubmitSuccess(true);
    setFormData(INITIAL_FORM_DATA);
    setCaptchaChecked(false);
    setErrors({});
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <section className="min-h-screen bg-[#d4e4f2] px-14 sm:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-12">
          <p className="gradient-text text-2xl tracking-wide mb-3 uppercase">
            HAVE ANY QUESTIONS?
          </p>
          <AnimatedTitle
            text={" SPEAK WITH OUR EXPERTS TODAY"}
            className="text-5xl md:text-6xl lg:text-7xl leading-tight text-[#242C37]"
          />

          <div className="grid sm:grid-cols-2 gap-10">
            <div>
              <AnimatedTitle
                text={"ADDRESS"}
                className="text-2xl mb-3 tracking-wide text-[#245597]"
              />
              <p className="text-gray-600 text-sm leading-relaxed">
                15442 Ventura Blvd,
                <br />
                Sherman Oaks, CA
                <br />
                91403
              </p>
            </div>
            <div>
              <AnimatedTitle
                text={"PHONE"}
                className="text-2xl mb-3 tracking-wide text-[#245597]"
              />

              <div className="text-gray-600 text-sm space-y-1">
                <p>
                  <a
                    href="tel:+19739328950"
                    className="hover:text-gray-900 transition">
                    +1 973 932 8950
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+14075281226"
                    className="hover:text-gray-900 transition">
                    +1 407 528 1226
                  </a>
                </p>
              </div>
            </div>
            <div>
              <AnimatedTitle
                text={"FOLLOW US"}
                className="text-2xl mb-3 tracking-wide text-[#245597]"
              />
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 transition border border-gray-200"
                    aria-label={link.ariaLabel}>
                    {link.name === "Instagram" ? (
                      <Instagram className="w-5 h-5 text-[#245597]" />
                    ) : (
                      <Linkedin className="w-5 h-5 text-[#245597]" />
                    )}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <AnimatedTitle
                text={"EMAIL"}
                className="text-2xl mb-3 tracking-wide text-[#245597]"
              />
              <div className="text-gray-600 text-sm space-y-1">
                <p>Interested in our services?</p>
                <p>
                  <a
                    href="mailto:hello@jets.partners"
                    className="hover:text-gray-900 transition">
                    hello@jets.partners
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#1c385b] p-8 md:p-10 rounded-2xl shadow-xl">
          <div className="text-center mb-8">
            <AnimatedTitle
              text={"GET IN TOUCH"}
              className="text-4xl md:text-5xl mb-2 text-white"
            />

            <p className="text-slate-300 text-sm">
              What better way to try out our reaction time?
            </p>
          </div>

          {submitSuccess && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg">
              <p className="text-green-200 text-sm text-center">
                ✓ Message sent successfully! We will get back to you soon.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {Object.keys(INITIAL_FORM_DATA).map((key) => (
              <div key={key}>
                <label className="block text-sm font-medium mb-2 text-white capitalize">
                  {key.replace(/([A-Z])/g, " $1")}
                </label>
                {key === "message" ? (
                  <textarea
                    name={key}
                    value={formData[key as keyof FormData]}
                    onChange={handleChange}
                    placeholder="Your message"
                    rows={4}
                    className={`w-full bg-transparent text-white text-base px-0 py-3 border-b ${
                      errors[key as keyof FormErrors]
                        ? "border-red-500"
                        : "border-slate-600"
                    } focus:border-blue-400 focus:outline-none placeholder-slate-500 resize-none transition-colors`}
                  />
                ) : (
                  <input
                    type={
                      key === "email"
                        ? "email"
                        : key === "phone"
                        ? "tel"
                        : "text"
                    }
                    name={key}
                    value={formData[key as keyof FormData]}
                    onChange={handleChange}
                    placeholder={key}
                    className={`w-full bg-transparent text-white text-base px-0 py-3 border-b ${
                      errors[key as keyof FormErrors]
                        ? "border-red-500"
                        : "border-slate-600"
                    } focus:border-blue-400 focus:outline-none placeholder-slate-500 transition-colors`}
                  />
                )}
                {errors[key as keyof FormErrors] && (
                  <p className="mt-1 text-sm text-red-400">
                    {errors[key as keyof FormErrors]}
                  </p>
                )}
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium mb-2 text-white">
                Captcha
              </label>
              <div
                className={`bg-white p-4 rounded inline-flex items-center gap-3 ${
                  errors.captcha ? "border-2 border-red-500" : ""
                }`}>
                <input
                  type="checkbox"
                  checked={captchaChecked}
                  onChange={handleCaptchaChange}
                  className="w-6 h-6 cursor-pointer"
                />
                <label className="text-sm text-gray-700 cursor-pointer">
                  I am not a robot
                </label>
              </div>
              {errors.captcha && (
                <p className="mt-1 text-sm text-red-400">{errors.captcha}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-white  text-slate-800  py-4 rounded-lg transition-colors duration-200 ${
                isSubmitting
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:hover:bg-[#5780b8] hover:text-white"
              }`}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "../../lib/validations/contactSchema";

const API_URL = "https://backend-eksamen-mp-vv.onrender.com";

// === CONTACT FORM ===
export default function ContactForm() {
  // === FORM STATUS ===
  const [status, setStatus] = useState("idle");

  // === FORM VALIDATION ===
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      content: "",
    },
  });

  // === HANDLE FORM SUBMISSION ===
  async function onSubmit(data) {
    setStatus("idle");

    try {
      const response = await fetch(`${API_URL}/contact_messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          date: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Message could not be sent");
      }

      setStatus("success");
      reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  // === RETURN CONTACT FORM ===
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mx-auto flex max-w-2xl flex-col gap-6"
    >
      <h2 className="mb-4 text-2xl font-medium uppercase">
        Get in Touch
      </h2>

      {/* === NAME === */}
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="font-medium uppercase">
          Name
        </label>

        <input
          id="name"
          type="text"
          autoComplete="name"
          {...register("name")}
          className="border border-white/30 bg-transparent px-4 py-3 text-white outline-none focus:border-[var(--color-primary)]"
        />

        {errors.name && (
          <p className="text-sm text-red-400">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* === EMAIL === */}
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="font-medium uppercase">
          Email
        </label>

        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
          className="border border-white/30 bg-transparent px-4 py-3 text-white outline-none focus:border-[var(--color-primary)]"
        />

        {errors.email && (
          <p className="text-sm text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* === MESSAGE === */}
      <div className="flex flex-col gap-2">
        <label htmlFor="content" className="font-medium uppercase">
          Message
        </label>

        <textarea
          id="content"
          rows={6}
          {...register("content")}
          className="resize-y border border-white/30 bg-transparent px-4 py-3 text-white outline-none focus:border-[var(--color-primary)]"
        />

        {errors.content && (
          <p className="text-sm text-red-400">
            {errors.content.message}
          </p>
        )}
      </div>

      {/* === SUBMIT BUTTON === */}
      <div className="flex w-full justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="!w-fit !bg-black !text-white !border-x-0 !border-t !border-b !border-white px-10 py-3 font-medium uppercase cursor-pointer transition-colors duration-300 hover:!text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </div>

      {/* === STATUS MESSAGES === */}
      <div role="status" aria-live="polite">
        {status === "success" && (
          <p className="text-green-400">
            Your message has been sent successfully!
          </p>
        )}

        {status === "error" && (
          <p className="text-red-400">
            Something went wrong. Please try again.
          </p>
        )}
      </div>
    </form>
  );
}
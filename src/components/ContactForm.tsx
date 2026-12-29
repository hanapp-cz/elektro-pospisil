"use client";

import * as React from "react";

import Link from "next/link";
import { Form } from "radix-ui";
import ReCAPTCHA from "react-google-recaptcha";

import { PRIVACY_PATH, RECAPTCHA_SITE_KEY } from "@/config/config";

import { FieldError, FormField, FormStatus, SubmitButton } from "./Form";

type TStatus = PropsOf<typeof FormStatus>["status"];
type TCaptchaSize = "normal" | "compact";
type TProps = NoChildren;

// the normal reCAPTCHA is 304px wide and doesn't fit the form below this width
const COMPACT_CAPTCHA_QUERY = "(max-width: 351px)";

export const ContactForm: React.FC<TProps> = () => {
  const refForm = React.useRef<HTMLFormElement>(null);
  const refCaptcha = React.useRef<ReCAPTCHA>(null);
  const [status, setStatus] = React.useState<TStatus>("idle");
  // null until the visitor starts using the form, so that Google's script
  // isn't loaded for those who only read the page
  const [captchaSize, setCaptchaSize] = React.useState<TCaptchaSize | null>(
    null
  );

  const loadCaptcha = () => {
    if (captchaSize) return;
    const isNarrow = window.matchMedia(COMPACT_CAPTCHA_QUERY).matches;
    setCaptchaSize(isNarrow ? "compact" : "normal");
  };

  const handleSubmit = async (formData: FormData) => {
    if (!refCaptcha.current?.getValue()) {
      loadCaptcha();
      setStatus("captchaMissing");
      return;
    }

    setStatus("pending");

    const isSuccess = await sendMessage(formData);

    setStatus(isSuccess ? "success" : "error");
    // a reCAPTCHA token can be verified only once, the next attempt needs a new one
    refCaptcha.current?.reset();

    if (isSuccess) {
      refForm.current?.reset();
    }
  };

  const handleFocus = () => {
    loadCaptcha();
    startAgain();
  };

  const startAgain = () => {
    if (status !== "success") return;
    setStatus("idle");
  };

  const clearCaptchaMessage = () => {
    if (status !== "captchaMissing") return;
    setStatus("idle");
  };

  return (
    <Form.Root
      ref={refForm}
      onFocus={handleFocus}
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(new FormData(e.currentTarget));
      }}
      className="flex flex-col gap-y-4"
    >
      <div className="flex flex-wrap gap-4 [&>*]:flex-1">
        <FormField fieldName="firstName" label="Jméno" autoComplete="given-name" />
        <FormField
          fieldName="lastName"
          label="Příjmení"
          autoComplete="family-name"
        />
      </div>

      <FormField
        fieldName="email"
        label="E-mail"
        type="email"
        autoComplete="email"
        isRequired
      >
        <FieldError match="valueMissing">Zadejte váš e-mail.</FieldError>
        <FieldError match="typeMismatch">
          E-mail není vyplněný správně.
        </FieldError>
      </FormField>

      <FormField
        fieldName="phone"
        label="Telefon"
        type="tel"
        autoComplete="tel"
      />

      <FormField
        fieldName="message"
        minLength={10}
        label="Zpráva"
        type="textarea"
        isRequired
      >
        <FieldError match="valueMissing">Napište nám zprávu.</FieldError>
        <FieldError match="tooShort">
          Zpráva musí mít aspoň 10 znaků.
        </FieldError>
      </FormField>

      <div className="min-h-[78px] flex items-center">
        {captchaSize ? (
          <ReCAPTCHA
            ref={refCaptcha}
            sitekey={RECAPTCHA_SITE_KEY}
            size={captchaSize}
            onChange={clearCaptchaMessage}
          />
        ) : (
          <p className="text-sm text-gray-600">
            Formulář chrání Google reCAPTCHA. Načte se, až ho začnete vyplňovat.
          </p>
        )}
      </div>
      <div className="ml-1 sm:ml-0 flex flex-col sm:flex-row gap-4 sm:items-center">
        <SubmitButton isPending={status === "pending"} />
        <FormStatus status={status} />
      </div>

      <p className="text-sm text-gray-600">
        Jak s vašimi údaji nakládáme, popisuje{" "}
        <Link href={PRIVACY_PATH} className="underline">
          ochrana osobních údajů
        </Link>
        .
      </p>
    </Form.Root>
  );
};

// * HELPERS

const sendMessage = async (formData: FormData): Promise<boolean> => {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    return response.ok;
  } catch {
    // the request never reached the server, e.g. the visitor is offline
    return false;
  }
};

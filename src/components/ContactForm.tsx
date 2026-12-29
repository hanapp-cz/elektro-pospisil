"use client";

import * as React from "react";

import { Form } from "radix-ui";
import ReCAPTCHA from "react-google-recaptcha";

import { RECAPTCHA_SITE_KEY } from "@/config/config";

import { FieldError, FormField, FormStatus, SubmitButton } from "./Form";

type TStatus = PropsOf<typeof FormStatus>["status"];
type TProps = NoChildren;

export const ContactForm: React.FC<TProps> = () => {
  const refForm = React.useRef<HTMLFormElement>(null);
  const refCaptcha = React.useRef<ReCAPTCHA>(null);
  const [status, setStatus] = React.useState<TStatus>("idle");

  const handleSubmit = async (formData: FormData) => {
    if (!refCaptcha.current?.getValue()) {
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
      onFocus={startAgain}
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(new FormData(e.currentTarget));
      }}
      className="flex flex-col gap-y-4"
    >
      <div className="flex flex-wrap gap-4 [&>*]:flex-1">
        <FormField fieldName="firstName" label="Jméno" />
        <FormField fieldName="lastName" label="Příjmení" />
      </div>

      <FormField fieldName="email" label="E-mail" type="email" isRequired>
        <FieldError match="valueMissing">Zadejte váš e-mail.</FieldError>
        <FieldError match="typeMismatch">
          E-mail není vyplněný správně.
        </FieldError>
      </FormField>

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

      <ReCAPTCHA
        ref={refCaptcha}
        sitekey={RECAPTCHA_SITE_KEY}
        onChange={clearCaptchaMessage}
      />
      <div className="ml-1 sm:ml-0 flex flex-col sm:flex-row gap-4 sm:items-center">
        <SubmitButton isPending={status === "pending"} />
        <FormStatus status={status} />
      </div>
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

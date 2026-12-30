import * as React from "react";

import { Form } from "radix-ui";

import { getButtonStyles } from "../ButtonLink";

type TProps = NoChildren & {
  isPending: boolean;
};

export const SubmitButton: React.FC<TProps> = ({ isPending }) => {
  return (
    <Form.Submit asChild>
      <button
        type="submit"
        className={getButtonStyles(
          "py-3 px-8 text-sm min-w-36 justify-center self-start disabled:opacity-60 disabled:cursor-default"
        )}
        disabled={isPending}
      >
        {isPending ? "Odesílání..." : "Odeslat"}
      </button>
    </Form.Submit>
  );
};

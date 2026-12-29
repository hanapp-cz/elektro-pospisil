import * as React from "react";

import { PHONE } from "@/config/config";
import { cn } from "@/utils/cn";

type TStatus = "idle" | "pending" | "captchaMissing" | "success" | "error";

type TProps = NoChildren & {
  status: TStatus;
};

const MESSAGES: Record<TStatus, string | null> = {
  idle: null,
  pending: null,
  captchaMissing: "Potvrďte prosím, že nejste robot.",
  success: "Zpráva byla úspěšně odeslána.",
  error: `Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo zavolejte na ${PHONE.replaceAll(" ", "\u00a0")}.`,
};

export const FormStatus: React.FC<TProps> = ({ status }) => {
  const message = MESSAGES[status];

  // The live region stays mounted even when empty: screen readers announce
  // only changes inside a region that already exists.
  return (
    <div role="status" className="font-medium">
      {message && (
        <p
          className={cn(
            status === "success" ? "text-secondary" : "text-red-600"
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
};

"use client";

import type { BrandingSettings } from "@zitadel/proto/zitadel/settings/v2/branding_settings_pb";
import type { ReactNode } from "react";

export function DynamicTheme({ children }: {
  branding?: BrandingSettings;
  children: ReactNode | ((isSideBySide: boolean) => ReactNode);
}) {
  return <div className="identity-fields">{typeof children === "function" ? children(false) : children}</div>;
}

import React, { ReactNode } from "react";
import PasswordLayoutComponent from "@/components/Pages/CreatePassword/layout";

function PasswordLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <PasswordLayoutComponent>{children}</PasswordLayoutComponent>;
}

export default PasswordLayout;

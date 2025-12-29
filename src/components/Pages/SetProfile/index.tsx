"use client";

import { Title } from "@mantine/core";
import { useAuth } from "@/lib/Contexts/AuthProvider";
import { USER_ROLE } from "@/constants";
import { InvestorProfileForm } from "./InvestorProfileForm";
import { AgentProfileForm } from "./AgentProfileForm";

export default function SetProfilePage() {
  const { userData } = useAuth();
  console.log("userData", userData);

  return (
    <>
      <Title ta="center" mb={24}>
        Complete Your Profile
      </Title>

      {userData?.role === USER_ROLE.INVESTOR ? (
        <InvestorProfileForm />
      ) : (
        <AgentProfileForm />
      )}
    </>
  );
}

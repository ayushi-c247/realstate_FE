"use client";

import { TextInput, MultiSelect, Button, Box } from "@mantine/core";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAuth } from "@/lib/Contexts/AuthProvider";
import { showNotification } from "@mantine/notifications";
import { useRouter } from "next/navigation";
import { paths } from "@/routes";
import { USER_ROLE } from "@/constants";
import { investorProfileSchema } from "@/constants/validationSchemas/user";

export const InvestorProfileForm = () => {
  const router = useRouter();
  const { userData } = useAuth();

  //   const { mutateAsync, isPending } = useCreateUserProfileMutation();

  const { register, handleSubmit, setValue, formState } = useForm({
    resolver: yupResolver(investorProfileSchema),
  });

  const onSubmit = async (data: any) => {
    try {
      //   await mutateAsync({
      //     user_id: userData.id,
      //     role: USER_ROLE.INVESTOR,
      //     data,
      //   });

      showNotification({
        title: "Success",
        message: "Investor profile created successfully",
        color: "green",
      });

      router.replace(paths.ROOT_DASHBOARD);
    } catch (error: any) {
      showNotification({
        title: "Error",
        message: error.message,
        color: "red",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* <Select
        label="Risk Tolerance"
        data={["Low", "Medium", "High"]}
        {...register("risk_tolerance")}
        error={formState.errors.risk_tolerance?.message}
      /> */}

      <TextInput
        label="Minimum Budget"
        type="number"
        mt="md"
        {...register("budget_min")}
        error={formState.errors.budget_min?.message}
      />

      <TextInput
        label="Maximum Budget"
        type="number"
        mt="md"
        {...register("budget_max")}
        error={formState.errors.budget_max?.message}
      />

      <MultiSelect
        label="Preferred Property Types"
        data={["Apartment", "Villa", "Commercial"]}
        mt="md"
        onChange={(value) => setValue("preferred_property_types", value)}
        error={formState.errors.preferred_property_types?.message}
      />

      <Box mt="xl">
        <Button type="submit" fullWidth>
          Save Profile
        </Button>
      </Box>
    </form>
  );
};

"use client";
import * as yup from "yup";
import { EMAIL_MAX_LENGTH, NAME_MAX_LENGTH } from "@/constants";
import { REGEX_TO_CONTAIN_CHARACTER } from "@/constants/common";

export const addUserSchema = (t: (key: string) => string) =>
  yup.object().shape({
    first_name: yup
      .string()
      .trim()
      .required(t("validation.firstName.required"))
      .max(NAME_MAX_LENGTH, t("validation.firstName.max"))
      .matches(
        REGEX_TO_CONTAIN_CHARACTER,
        t("validation.firstName.onlyCharacters")
      ),

    last_name: yup
      .string()
      .trim()
      .required(t("validation.lastName.required"))
      .max(NAME_MAX_LENGTH, t("validation.lastName.max"))
      .matches(
        REGEX_TO_CONTAIN_CHARACTER,
        t("validation.lastName.onlyCharacters")
      ),

    email: yup
      .string()
      .transform((val) => val?.trim())
      .max(EMAIL_MAX_LENGTH, t("validation.email.max"))
      .required(t("validation.email.required"))
      .email(t("validation.email.inValidMail"))
      .test(
        "no-spaces",
        t("validation.email.space"),
        (value) => !/\s/.test(value || "")
      ),
  });

// You need to call addLessonSchema with a dummy function to get the schema type
export type baseParentSchema = yup.InferType<ReturnType<typeof addUserSchema>>;

export const updateUserDetailSchema = yup.object().shape({
  first_name: yup
    .string()
    .required("First name is required")
    .max(80, "First name must not exceed 50 characters")
    .trim()
    .matches(/^[A-Za-z\s'-]+$/, "First name cannot contain numbers"),
  last_name: yup
    .string()
    .required("Last name is required")
    .max(80, "Last name must not exceed 50 characters")
    .trim()
    .matches(/^[A-Za-z\s'-]+$/, "Last name cannot contain numbers"),
  country_id: yup
    .number()
    .transform((value, originalValue) => {
      if (
        originalValue === null ||
        originalValue === "" ||
        isNaN(Number(originalValue))
      ) {
        return null;
      }
      return Number(originalValue);
    })
    .when("role", {
      is: (role: string) => role === "parent" || role === "co_parent",
      then: (schema) => schema.required("Country is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
  email: yup
    .string()
    .max(80, "Email must not exceed 50 characters")
    .transform((value) => value?.trim())
    .required("Email is required")
    .test(
      "no-spaces",
      "Email cannot contain spaces",
      (value) => !/\s/.test(value || "")
    ),
  role: yup
    .string()
    .required("Role is required")
    .oneOf(
      ["parent", "child", "co_parent", "admin"],
      "Role must be parent, child, or co_parent"
    ),
  avatar_link: yup.string().notRequired(),
});

export const investorProfileSchema = yup.object({
  risk_tolerance: yup.string().required("Risk tolerance is required"),
  budget_min: yup.number().required("Minimum budget is required").positive(),
  budget_max: yup
    .number()
    .required("Maximum budget is required")
    .moreThan(yup.ref("budget_min"), "Max must be greater than Min"),
  preferred_property_types: yup
    .array()
    .of(yup.string())
    .min(1, "Select at least one property type"),
});

export const agentProfileSchema = yup.object({
  company_name: yup.string().required("Company name is required"),
  contact_number: yup.string().required("Contact number is required"),
  license_number: yup.string().required("License number is required"),
});

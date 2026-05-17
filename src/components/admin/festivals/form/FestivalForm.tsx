"use client";

import { useTransition } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";


import {
  festivalSchema,
  FestivalInput,
} from "@/schemas/festival/festival.schema";

import FestivalFormHeader from "./FestivalFormHeader";
import FestivalInfoSection from "./FestivalInfoSection";
import { FestivalDatesSection } from "./FestivalDatesSection";
import FestivalPosterSection from "./FestivalPosterSection";
import FestivalRulesSection from "./FestivalRulesSection";
import FestivalSettingsSection from "./FestivalSettingsSection";
import MobileSubmitBar from "./MobileSubmitBar";
import CompetitionCategories from "../CompetitionCategories";
import FestivalSeoSection from "./FestivalSeoSection";

// interface Props {
//   mode: "create" | "edit";
//   initialData?: Partial<FestivalInput>;
//   onSubmitAction: (data: FestivalInput) => Promise<any>;
// }
// interface Props {
//   mode: "create" | "edit";
//   initialData?: Partial<FestivalInput> & { id?: string };
//   onSubmitAction: (data: FestivalInput) => Promise<any>;
// }
interface Props {
  mode: "create" | "edit";
  initialData?: Partial<FestivalInput>;
  onSubmitAction: (data: any) => Promise<any>;
}



export function FestivalForm({
  mode,
  initialData,
  onSubmitAction,
}: Props) {
  const [pending, startTransition] = useTransition();

  const methods = useForm<FestivalInput>({
    mode: "onChange",
    resolver: zodResolver(festivalSchema),

    defaultValues: {
      title: "",
      description: "",
      poster: null,

      slug: "",
      seoTitle: "",
      seoDescription: "",

      requiresAcceptanceOfTerms: false,
      termsText: "",
      termsUrl: "",

      registrationStartDate: "",
      registrationStartTime: "",

      registrationEndDate: "",
      registrationEndTime: "",

      festivalStartDate: "",
      festivalStartTime: "",

      festivalEndDate: "",
      festivalEndTime: "",

      basePrice: undefined,
      capacity: undefined,

      requiresResume: false,
      requiresInterview: false,

      requiresSubmission: false,
      submissionTypes: [],

      allowInstallments: false,
      maxInstallments: undefined,

      categories: [],

      categoryDraft: {
        title: "عنوان پیش‌فرض",
        description: "",
        price: undefined,
        capacity: undefined,
        requiresResume: false,
        requiresInterview: false,
        requiresSubmission: false,
        submissionTypes: [],
      },

      ...initialData,
    },
  });

  useEffect(() => {
  if (initialData) {
    methods.reset({
      ...methods.getValues(),
      ...initialData,
    });
  }
}, [initialData]);

  const isEdit = mode === "edit";

  const onSubmit = (values: FestivalInput) => {
    startTransition(async () => {
      const res = await onSubmitAction(values);
      console.log(res);
    });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(
          onSubmit,
          (errors) => {
            console.log("FORM ERRORS", JSON.stringify(errors, null, 2));
          }
        )}
        className="relative mx-auto max-w-7xl space-y-8 px-4 pb-24 pt-6 md:pb-0"
      >
        <FestivalFormHeader
          title={isEdit ? "ویرایش جشنواره" : "ایجاد جشنواره"}
          subtitle={
            isEdit
              ? "ویرایش اطلاعات جشنواره"
              : "ایجاد دوره جدید جشنواره"
          }
          submitLabel={
            isEdit ? "ذخیره تغییرات" : "انتشار جشنواره"
          }
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <FestivalInfoSection />
            <FestivalDatesSection />
            <FestivalRulesSection />
            <CompetitionCategories />
            <FestivalSeoSection />
          </div>

          <div className="space-y-6 lg:sticky lg:top-6 lg:h-fit">
            <FestivalPosterSection />
            <FestivalSettingsSection />
          </div>
        </div>

        <MobileSubmitBar />
      </form>
    </FormProvider>
  );
}

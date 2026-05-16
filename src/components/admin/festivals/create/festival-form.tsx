//festival-form.tsx
"use client";
import { useTransition,useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  festivalSchema,
  FestivalInput
} from "@/schemas/festival/festival.schema";
import CreateFestivalHeader from "./CreateFestivalHeader";
import FestivalInfoSection from "./FestivalInfoSection";
import { FestivalDatesSection } from "./FestivalDatesSection";
import FestivalPosterSection from "./FestivalPosterSection";
import FestivalRulesSection from "./FestivalRulesSection";
import FestivalSettingsSection from "./FestivalSettingsSection";
import MobileSubmitBar from "./MobileSubmitBar";
import CompetitionCategories from "../CompetitionCategories";
import FestivalSeoSection from "./FestivalSeoSection";

import { createFestivalAction } from "@/app/admin/festivals/create/actions";

export function FestivalForm() {
  const [pending, startTransition] = useTransition();

  const methods = useForm<FestivalInput>({
    mode: "onChange",
    resolver: zodResolver(festivalSchema),
    defaultValues: {
      title: "",
      description: "",
      poster: null,

      // SEO
      slug: "",
      seoTitle: "",
      seoDescription: "",

      requiresAcceptanceOfTerms: false,
      termsText: "",
      termsUrl: "",

      //   registrationStart: "",
      //   registrationEnd: "",
      //   startDate: "",
      //   endDate: "",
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
        title: "نوان پیش‌فرض",
        description: "",
        price: undefined,
        capacity: undefined,
        requiresResume: false,
        requiresInterview: false,
        requiresSubmission: false,
        submissionTypes: [],
      },
    },
  });


  const onSubmit = (values: FestivalInput) => {
    startTransition(async () => {
      // const res = await createFestivalAction(values);
      // console.log(res);
      console.log("START ACTION CALL");
    const res = await createFestivalAction(values);
    console.log("ACTION RESULT", res);
    });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit,
    (errors) => {
      console.log("FORM ERRORS", JSON.stringify(errors, null, 2));
    })}
        className="relative mx-auto max-w-7xl space-y-8 px-4 pb-24 pt-6 md:pb-0"
      >
        <CreateFestivalHeader />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="space-y-6 lg:col-span-2">
            <FestivalInfoSection />

            <FestivalDatesSection />

            <FestivalRulesSection />

            <CompetitionCategories />

            <FestivalSeoSection />
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-6 lg:h-fit">
            <FestivalPosterSection />

            <FestivalSettingsSection />
          </div>
        </div>

        {/* Mobile submit */}
        <MobileSubmitBar />
      </form>
    </FormProvider>
  );
}

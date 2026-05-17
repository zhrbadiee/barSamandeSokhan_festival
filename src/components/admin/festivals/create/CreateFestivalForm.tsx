//CreateFestivalForm.tsx
"use client";

import { useTransition } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast/ToastProvider";
import {
  festivalSchema,
  FestivalInput,
} from "@/schemas/festival/festival.schema";

import FestivalFormHeader from "../form/FestivalFormHeader";
import FestivalInfoSection from "../form/FestivalInfoSection";
import { FestivalDatesSection } from "../form/FestivalDatesSection";
import FestivalPosterSection from "../form/FestivalPosterSection";
import FestivalRulesSection from "../form/FestivalRulesSection";
import FestivalSettingsSection from "../form/FestivalSettingsSection";
import MobileSubmitBar from "../form/MobileSubmitBar";
import CompetitionCategories from "../CompetitionCategories";
import FestivalSeoSection from "../form/FestivalSeoSection";

import { createFestivalAction } from "@/app/admin/festivals/create/actions";

export function CreateFestivalForm() {
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const { showToast } = useToast();

  const methods = useForm<FestivalInput>({
    mode: "onChange",
    resolver: zodResolver(festivalSchema),

    defaultValues: {
      title: "",
      description: "",
      status: "DRAFT",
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
    },
  });

  // const onSubmit = (values: FestivalInput) => {
  //   startTransition(async () => {
  //     const res = await createFestivalAction(values);
  //     console.log(res);
  //   });
  // };
  const onSubmit = (values: FestivalInput) => {
    startTransition(async () => {
      const res = await createFestivalAction(values);

      if (res?.success) {
        showToast("جشنواره با موفقیت ایجاد شد", "success");

        setTimeout(() => {
          router.push("/admin/festivals");
        }, 600);
      } else {
        showToast(res?.message || "خطا در ایجاد جشنواره", "error");
      }
    });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit, (errors) => {
          console.log("FORM ERRORS", JSON.stringify(errors, null, 2));
        })}
        className="relative mx-auto max-w-7xl space-y-8 px-4 pb-24 pt-6 md:pb-0"
      >
        <FestivalFormHeader
          title="ایجاد جشنواره"
          subtitle="ایجاد دوره جدید جشنواره"
          submitLabel="انتشار جشنواره"
        />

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

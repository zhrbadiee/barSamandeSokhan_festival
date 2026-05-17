// EditFestivalForm.tsx
"use client";

import { useTransition } from "react";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast/ToastProvider";

import {
  festivalSchema,
  FestivalInput,
} from "@/schemas/festival/festival.schema";

import { updateFestivalAction } from "@/app/admin/festivals/edit/[id]/actions";

import FestivalFormHeader from "../form/FestivalFormHeader";
import FestivalInfoSection from "../form/FestivalInfoSection";
import { FestivalDatesSection } from "../form/FestivalDatesSection";
import FestivalPosterSection from "../form/FestivalPosterSection";
import FestivalRulesSection from "../form/FestivalRulesSection";
import FestivalSettingsSection from "../form/FestivalSettingsSection";
import MobileSubmitBar from "../form/MobileSubmitBar";
import FestivalSeoSection from "../form/FestivalSeoSection";
import CompetitionCategories from "../CompetitionCategories";

interface Props {
  festival: any;
}

export function EditFestivalForm({ festival }: Props) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const { showToast } = useToast();

  const methods = useForm<FestivalInput>({
    resolver: zodResolver(festivalSchema),
    defaultValues: festival,
  });

  useEffect(() => {
    if (festival) {
      methods.reset(festival);
    }
  }, [festival, methods]);

  // console.log("FORM VALUES", methods.getValues());

  // const onSubmit = (values: FestivalInput) => {
  //   startTransition(async () => {
  //     const res = await updateFestivalAction({
  //       id: festival.id,
  //       ...values,
  //     });

  //     console.log(res);
  //   });
  // };


  const onSubmit = (values: FestivalInput) => {
  startTransition(async () => {
    try {
      const res = await updateFestivalAction({
        id: festival.id,
        ...values,
      });

      if (res?.success) {
        showToast("جشنواره با موفقیت ویرایش شد", "success");

        setTimeout(() => {
          router.push("/admin/festivals");
        }, 600);
      } else {
        showToast(res?.message || "خطا در ویرایش جشنواره", "error");
      }
    } catch (err) {
      showToast("خطا در ارتباط با سرور", "error");
      console.error("UPDATE ERROR", err);
    }
  });
};

  // const onSubmit = (values: FestivalInput) => {
  //   startTransition(async () => {
  //     try {
  //       const res = await updateFestivalAction({
  //         id: festival.id,
  //         ...values,
  //       });

  //       console.log("SUCCESS", res);
  //     } catch (err) {
  //       console.error("UPDATE ERROR", err);
  //     }
  //   });
  // };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit, (errors) => {
          console.log("FORM ERRORS", JSON.stringify(errors, null, 2));
        })}
        className="relative mx-auto max-w-7xl space-y-8 px-4 pb-24 pt-6 md:pb-0"
      >
        <FestivalFormHeader
          title="ویرایش جشنواره"
          subtitle="ویرایش اطلاعات جشنواره"
          submitLabel="ذخیره تغییرات"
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

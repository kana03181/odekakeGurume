'use client'

import { useState } from "react";
import { FormProvider } from "react-hook-form";
import type { UseFormReturn } from "react-hook-form";
import type { PostsForm, ValidatedPostsForm } from "@/app/_libs/schemas/posts.schema";
import Step1Form from "@/app/posts/new/_components/Step1Form"
import Step2Form from "@/app/posts/new/_components/Step2Form"
import { StepIndicator } from "@/app/posts/new/_components/StepIndicator"

type Props = {
  methods: UseFormReturn<PostsForm, unknown, ValidatedPostsForm>;
  onSubmit: (data: ValidatedPostsForm) => void | Promise<void>;
  mode: "create" | "edit";
}

export default function PostForm({
  methods,
  onSubmit,
  mode,
}: Props){
  const [step, setStep] = useState<1 | 2>(1);

  return (
    <FormProvider {...methods}>
      <div className="flex items-center justify-center flex-col pt-60">
        <h2 className="text-3xl font-medium">
          { mode === "create" ? "口コミ投稿" : "口コミ編集" }
        </h2>

        <StepIndicator step={step} />

        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className='space-y-8 w-full max-w-100'
        >
          {step === 1 && (
            <Step1Form onNext={() => setStep(2)}/>
          )}

          {step === 2 && (
            <Step2Form
              onPrev={() => setStep(1)}
              mode={mode}
            />
          )}
        </form>
      </div>
    </FormProvider>
  )
}

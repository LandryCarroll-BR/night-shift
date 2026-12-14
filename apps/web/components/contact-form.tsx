"use client"

import { useActionState, useId, useState } from "react"
import { submitContact, type ContactState } from "@/app/contact-action"
import { Button } from "@workspace/ui/components/button"
import { Field, FieldGroup, FieldLabel } from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import { Textarea } from "@workspace/ui/components/textarea"

const initialState: ContactState = { status: "idle", message: "" }
const empty = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  endTime: "",
  details: "",
}

export function ContactForm() {
  const [formKey, setFormKey] = useState(0)
  return (
    <div className="my-4 border bg-muted/10 p-4 font-heading lg:my-12 lg:p-12">
      <ContactFormInner
        key={formKey}
        onReset={() => setFormKey((key) => key + 1)}
      />
    </div>
  )
}

function ContactFormInner({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState(submitContact, initialState)
  const [values, setValues] = useState(empty)
  const formId = useId()
  if (state.status === "success")
    return (
      <div className="mt-10 space-y-4 text-center" role="status">
        <p>{state.message}</p>
        <Button type="button" onClick={onReset}>
          Send another inquiry
        </Button>
      </div>
    )
  const field = (
    name: keyof typeof empty,
    label: string,
    type = "text",
    required = false
  ) => (
    <Field className="min-w-0">
      <FieldLabel
        htmlFor={`${formId}-${name}`}
        className="text-lg font-normal tracking-normal normal-case"
      >
        {label}
        {required && <span className="sr-only"> (required)</span>}
      </FieldLabel>
      <Input
        id={`${formId}-${name}`}
        type={type}
        name={name}
        required={required}
        value={values[name]}
        onChange={(event) =>
          setValues({ ...values, [name]: event.target.value })
        }
        autoComplete={
          (
            {
              firstName: "given-name",
              lastName: "family-name",
              email: "email",
              phone: "tel",
            } as Partial<Record<keyof typeof empty, string>>
          )[name]
        }
        maxLength={
          name === "email"
            ? 254
            : name === "firstName" || name === "lastName" || name === "phone"
              ? 100
              : undefined
        }
      />
    </Field>
  )
  return (
    <form action={action} className="mt-10">
      <FieldGroup className="gap-7">
        <div className="grid gap-7 sm:grid-cols-2">
          {field("firstName", "First Name", "text", true)}
          {field("lastName", "Last Name", "text", true)}
        </div>
        {field("email", "Email Address", "email", true)}
        {field("phone", "Phone Number", "tel")}
        <div className="grid gap-7 sm:grid-cols-2">
          {field("date", "Date of your event", "date")}
          {field("time", "Start time of your event", "time")}
        </div>
        {field("endTime", "End time of your event", "time")}
        <Field>
          <FieldLabel
            htmlFor={`${formId}-details`}
            className="text-lg font-normal tracking-normal normal-case"
          >
            Can you tell us more about your event?
          </FieldLabel>
          <Textarea
            id={`${formId}-details`}
            name="details"
            maxLength={5000}
            value={values.details}
            onChange={(event) =>
              setValues({ ...values, details: event.target.value })
            }
          />
        </Field>
        <div className="flex flex-col items-center gap-4 text-center">
          <p role="status" aria-live="polite">
            {state.message}
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={pending}
            className="rounded-lg"
          >
            {pending ? "Sending…" : "Submit"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}

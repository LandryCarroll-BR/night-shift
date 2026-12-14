"use server"

import { checkBotId } from "botid/server"

export type ContactState = {
  status: "idle" | "success" | "error"
  message: string
}

export async function submitContact(
  _state: ContactState,
  formData: FormData
): Promise<ContactState> {
  try {
    const verification = await checkBotId({
      advancedOptions: { checkLevel: "basic" },
    })
    if (verification.isBot) {
      return {
        status: "error",
        message: "We couldn’t send your message right now. Please try again later.",
      }
    }
  } catch {
    console.error("Contact form: BotID verification failed")
    return {
      status: "error",
      message: "We couldn’t send your message right now. Please try again later.",
    }
  }

  const get = (key: string) => {
    const value = formData.get(key)
    return typeof value === "string" ? value.trim() : ""
  }
  const firstName = get("firstName")
  const lastName = get("lastName")
  const email = get("email")
  const phone = get("phone")
  const date = get("date")
  const time = get("time")
  const endTime = get("endTime")
  const details = get("details")
  if (
    !firstName ||
    !lastName ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    firstName.length > 100 ||
    lastName.length > 100 ||
    email.length > 254 ||
    phone.length > 100 ||
    details.length > 5000 ||
    (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) ||
    (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) ||
    (endTime && !/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime))
  ) {
    return {
      status: "error",
      message: "Please check your details and try again.",
    }
  }

  const {
    MONDAY_API_TOKEN,
    MONDAY_BOARD_ID,
    MONDAY_GROUP_ID,
    MONDAY_EMAIL_COLUMN_ID,
    MONDAY_PHONE_COLUMN_ID,
    MONDAY_EVENT_DATE_COLUMN_ID,
    MONDAY_EVENT_TIME_COLUMN_ID,
    MONDAY_DETAILS_COLUMN_ID,
  } = process.env
  if (
    !MONDAY_API_TOKEN ||
    !MONDAY_BOARD_ID ||
    !MONDAY_GROUP_ID ||
    !MONDAY_EMAIL_COLUMN_ID ||
    !MONDAY_PHONE_COLUMN_ID ||
    !MONDAY_EVENT_DATE_COLUMN_ID ||
    !MONDAY_EVENT_TIME_COLUMN_ID ||
    !MONDAY_DETAILS_COLUMN_ID
  ) {
    console.error("Contact form: monday configuration is incomplete")
    return {
      status: "error",
      message:
        "We couldn’t send your message right now. Please try again later.",
    }
  }

  const columns: Record<string, unknown> = {
    [MONDAY_EMAIL_COLUMN_ID]: { email, text: email },
    ...(phone && { [MONDAY_PHONE_COLUMN_ID]: phone }),
    ...(date && { [MONDAY_EVENT_DATE_COLUMN_ID]: date }),
    ...((time || endTime) && {
      [MONDAY_EVENT_TIME_COLUMN_ID]: [
        time && `Start: ${time}`,
        endTime && `End: ${endTime}`,
      ].filter(Boolean).join(" | "),
    }),
    ...(details && { [MONDAY_DETAILS_COLUMN_ID]: details }),
  }
  try {
    const response = await fetch("https://api.monday.com/v2", {
      method: "POST",
      headers: {
        Authorization: MONDAY_API_TOKEN,
        "Content-Type": "application/json",
        "API-Version": "2026-10",
      },
      body: JSON.stringify({
        query:
          "mutation ($board: ID!, $group: String!, $name: String!, $columns: JSON!) { create_item(board_id: $board, group_id: $group, item_name: $name, column_values: $columns) { id } }",
        variables: {
          board: MONDAY_BOARD_ID,
          group: MONDAY_GROUP_ID,
          name: `${firstName} ${lastName}`,
          columns: JSON.stringify(columns),
        },
      }),
      signal: AbortSignal.timeout(15000),
    })
    const result = await response.json()
    if (!response.ok || result.errors?.length || !result.data?.create_item?.id) {
      console.error("Contact form: monday rejected submission", {
        httpStatus: response.status,
        errorCodes: Array.isArray(result.errors)
          ? result.errors.map((error: { extensions?: { code?: string } }) =>
              error.extensions?.code ?? "unknown"
            )
          : [],
        requestId: result.extensions?.request_id,
      })
      throw new Error("monday request failed")
    }
    return {
      status: "success",
      message: "Thanks for getting in touch! We’ll be in touch soon.",
    }
  } catch (error) {
    console.error(
      "Contact form: monday submission failed",
      error instanceof Error ? error.message : "unknown error"
    )
    return {
      status: "error",
      message:
        "We couldn’t send your message right now. Please try again later.",
    }
  }
}

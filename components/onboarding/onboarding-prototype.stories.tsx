import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"

import { OnboardingPrototype } from "@/components/onboarding/onboarding-prototype"

const meta = {
  component: OnboardingPrototype,
  tags: ["ai-generated"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Clickable onboarding prototype based on the provided flow: sign up, role, calendar, availability, event type, booking customization, invite team decision, optional team invite, dashboard, and done.",
      },
    },
  },
} satisfies Meta<typeof OnboardingPrototype>

export default meta
type Story = StoryObj<typeof meta>

export const Flow: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { name: /scheduling onboarding/i })
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole("button", { name: /continue with email/i })
    )

    await expect(
      canvas.getByRole("heading", { name: /what is your role/i })
    ).toBeVisible()
  },
}

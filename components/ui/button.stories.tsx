import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect } from "storybook/test"
import { PlusIcon, SettingsIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { componentMetadata } from "@/components/ui/button-metadata"

function MetadataSection() {
  const { component, usage, accessibility, aiHints, designSystem } =
    componentMetadata

  return (
    <section className="max-w-4xl space-y-6 text-sm text-foreground">
      <div className="space-y-2">
        <div className="font-mono text-xs text-muted-foreground">
          {component.category} / {component.type}
        </div>
        <h2 className="text-2xl font-medium">{component.name} metadata</h2>
        <p className="max-w-2xl text-muted-foreground">
          {component.description}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10">
          <h3 className="font-medium">When to use</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
            {usage.useCases.map((useCase) => (
              <li key={useCase}>{useCase}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10">
          <h3 className="font-medium">AI guidance</h3>
          <p className="mt-3 text-muted-foreground">{aiHints.context}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {aiHints.keywords.slice(0, 10).map((keyword) => (
              <span
                key={keyword}
                className="rounded-4xl bg-muted px-2 py-1 text-xs font-medium"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10">
        <h3 className="font-medium">Variants</h3>
        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-3 py-2 font-medium">Variant</th>
                <th className="px-3 py-2 font-medium">Use case</th>
                <th className="px-3 py-2 font-medium">Visual rule</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(usage.variants).map(([variant, details]) => (
                <tr key={variant} className="border-t border-border">
                  <td className="px-3 py-2 font-mono text-xs">{variant}</td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {details.useCase}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {details.visual}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10">
        <h3 className="font-medium">Anti-patterns</h3>
        <div className="mt-4 grid gap-3">
          {usage.antiPatterns.map((antiPattern) => (
            <div
              key={antiPattern.scenario}
              className="rounded-xl border border-border p-4"
            >
              <div className="font-medium">{antiPattern.scenario}</div>
              <p className="mt-1 text-muted-foreground">
                {antiPattern.reason}
              </p>
              <p className="mt-2 text-muted-foreground">
                <span className="font-medium text-foreground">Instead:</span>{" "}
                {antiPattern.alternative}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10">
          <h3 className="font-medium">Accessibility</h3>
          <dl className="mt-3 space-y-2 text-muted-foreground">
            <div>
              <dt className="font-medium text-foreground">Keyboard</dt>
              <dd>{accessibility.keyboardSupport}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Screen reader</dt>
              <dd>{accessibility.screenReader}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Focus</dt>
              <dd>{accessibility.focusManagement}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10">
          <h3 className="font-medium">Design system</h3>
          <p className="mt-3 text-muted-foreground">{designSystem.guidance}</p>
          <dl className="mt-4 space-y-2 text-muted-foreground">
            {Object.entries(designSystem.tokens).map(([token, value]) => (
              <div key={token}>
                <dt className="font-mono text-xs text-foreground">{token}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

const meta = {
  component: Button,
  tags: ["autodocs", "ai-generated"],
  args: {
    children: "Button",
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `${componentMetadata.component.description}

## AI Component Metadata

This component has AI-ready metadata in \`components/ui/button-metadata.ts\`. The metadata defines when agents should use Button, how to choose variants and sizes, which anti-patterns to avoid, and what accessibility constraints must be preserved.`,
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: "Save changes",
  },
}

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Cancel",
  },
}

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "View details",
  },
}

export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: "Dismiss",
  },
}

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Delete project",
  },
}

export const LinkVariant: Story = {
  args: {
    variant: "link",
    children: "Read more",
  },
}

export const WithIcon: Story = {
  render: () => (
    <Button>
      <PlusIcon data-icon="inline-start" />
      New item
    </Button>
  ),
}

export const IconOnly: Story = {
  render: () => (
    <Button variant="ghost" size="icon" aria-label="Open settings">
      <SettingsIcon />
    </Button>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: /open settings/i })
    ).toHaveAttribute("aria-label", "Open settings")
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}

export const Metadata: Story = {
  parameters: {
    layout: "padded",
  },
  render: () => <MetadataSection />,
}

export const CssCheck: Story = {
  args: {
    children: "Submit",
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: /submit/i })
    const styles = getComputedStyle(button)

    await expect(styles.height).toBe("36px")
    await expect(styles.fontFamily).toContain("Noto Sans")
  },
}

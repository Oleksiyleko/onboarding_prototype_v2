// AI-ready metadata for components/ui/button.tsx.
// Keep this in sync with Button, buttonVariants, and design.md.
export const componentMetadata = {
  component: {
    name: "Button",
    category: "atoms",
    description:
      "Pill-shaped shadcn/ui action control for triggering user actions, submitting forms, opening overlays, and compact icon actions.",
    type: "interactive",
    source: "components/ui/button.tsx",
  },

  usage: {
    useCases: [
      "primary-actions",
      "form-submission",
      "dialog-confirmations",
      "toolbar-actions",
      "menu-or-popover-triggers",
      "icon-only-actions",
      "link-styled-actions",
      "destructive-actions",
    ],

    requiredProps: [],

    props: {
      variant: {
        required: false,
        defaultValue: "default",
        values: ["default", "outline", "secondary", "ghost", "destructive", "link"],
        description:
          "Controls visual hierarchy and semantic intent. Prefer default for the single primary action, secondary/outline/ghost for supporting actions, destructive for dangerous actions, and link for inline action text.",
      },
      size: {
        required: false,
        defaultValue: "default",
        values: [
          "default",
          "xs",
          "sm",
          "lg",
          "icon",
          "icon-xs",
          "icon-sm",
          "icon-lg",
        ],
        description:
          "Controls fixed height, icon sizing, and horizontal padding. Use icon sizes only when the button has an accessible label.",
      },
      asChild: {
        required: false,
        defaultValue: false,
        values: [true, false],
        description:
          "Renders the button styling onto a child element through Slot.Root. Use when the underlying semantic element should be a link or custom trigger.",
      },
      className: {
        required: false,
        description:
          "For local layout adjustments only. Avoid overriding design tokens, focus styles, disabled styles, or core variant colors.",
      },
      children: {
        required: false,
        description:
          "Visible label and optional Lucide icon. Text labels are strongly preferred unless the icon-only variant has an aria-label.",
      },
    },

    variants: {
      default: {
        useCase: "Primary action or main call-to-action in a surface.",
        visual:
          "bg-primary text-primary-foreground hover:bg-primary/80 with rounded-4xl pill shape.",
      },
      outline: {
        useCase:
          "Secondary actions that need a visible boundary, especially in forms, dialogs, filters, and toolbars.",
        visual:
          "border-border bg-input/30 hover:bg-input/50 hover:text-foreground.",
      },
      secondary: {
        useCase:
          "Supporting actions with quiet filled emphasis, cancel-adjacent actions, and low-risk alternate choices.",
        visual:
          "bg-secondary text-secondary-foreground with a subtle foreground color mix on hover.",
      },
      ghost: {
        useCase:
          "Chrome-light actions in toolbars, menus, dense sidebars, table rows, and icon controls.",
        visual:
          "Transparent by default, hover:bg-muted hover:text-foreground.",
      },
      destructive: {
        useCase:
          "Delete, remove, reset, revoke, and other dangerous actions. Usually pair with confirmation copy.",
        visual:
          "Tinted destructive background with destructive text rather than a full solid red button.",
      },
      link: {
        useCase:
          "Inline action text that behaves visually like a link while still triggering an action.",
        visual: "text-primary underline-offset-4 hover:underline.",
      },
    },

    sizes: {
      default: {
        height: "36px",
        useCase: "Standard app actions.",
      },
      xs: {
        height: "24px",
        useCase: "Dense metadata actions, compact badges, and small table controls.",
      },
      sm: {
        height: "32px",
        useCase: "Compact forms, table rows, sidebars, and toolbars.",
      },
      lg: {
        height: "40px",
        useCase: "Higher emphasis actions without becoming hero-scale.",
      },
      icon: {
        size: "36px",
        useCase: "Standard icon-only actions with aria-label.",
      },
      "icon-xs": {
        size: "24px",
        useCase: "Very dense icon-only actions with aria-label.",
      },
      "icon-sm": {
        size: "32px",
        useCase: "Compact icon-only actions with aria-label.",
      },
      "icon-lg": {
        size: "40px",
        useCase: "Larger icon-only actions with aria-label.",
      },
    },

    commonPatterns: [
      {
        name: "primary-action",
        description:
          "Use for the main action in a card, form, dialog footer, page toolbar, or focused workflow.",
        composition: `
import { Button } from "@/components/ui/button"

<Button>Save changes</Button>
        `,
      },
      {
        name: "secondary-action-pair",
        description:
          "Use one primary button with a quieter secondary action when the user needs a clear default choice.",
        composition: `
import { Button } from "@/components/ui/button"

<div className="flex items-center gap-2">
  <Button variant="secondary">Cancel</Button>
  <Button>Publish</Button>
</div>
        `,
      },
      {
        name: "destructive-action",
        description:
          "Use destructive only for dangerous actions; keep the label explicit and action-oriented.",
        composition: `
import { Button } from "@/components/ui/button"

<Button variant="destructive">Delete project</Button>
        `,
      },
      {
        name: "icon-with-label",
        description:
          "Use Lucide icons as supportive cues. Put icons inside the button and rely on the built-in icon sizing.",
        composition: `
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

<Button>
  <PlusIcon data-icon="inline-start" />
  New item
</Button>
        `,
      },
      {
        name: "icon-only-button",
        description:
          "Use icon sizes for compact actions. Always provide an accessible name.",
        composition: `
import { SettingsIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

<Button variant="ghost" size="icon" aria-label="Open settings">
  <SettingsIcon />
</Button>
        `,
      },
      {
        name: "link-semantics-with-as-child",
        description:
          "Use asChild when a control should navigate with link semantics while preserving button styling.",
        composition: `
import Link from "next/link"
import { Button } from "@/components/ui/button"

<Button asChild variant="outline">
  <Link href="/settings">Open settings</Link>
</Button>
        `,
      },
    ],

    antiPatterns: [
      {
        scenario: "multiple-primary-buttons-in-one-decision-area",
        reason:
          "The default variant is visually dominant. Multiple default buttons make the action hierarchy ambiguous.",
        alternative:
          "Use one default button and render the other actions as secondary, outline, ghost, or link.",
      },
      {
        scenario: "icon-only-without-accessible-name",
        reason:
          "A screen reader cannot infer the action from the icon alone, and many users may not recognize the symbol.",
        alternative:
          "Add aria-label, or include visible text beside the icon.",
      },
      {
        scenario: "using-button-for-navigation-without-asChild",
        reason:
          "Buttons trigger actions; links navigate. Incorrect semantics harm keyboard and assistive technology behavior.",
        alternative:
          "Use Button asChild with a Next.js Link, or use a plain Link when button styling is unnecessary.",
      },
      {
        scenario: "overriding-core-design-tokens-with-className",
        reason:
          "Ad hoc colors, radii, and focus styles break the Shadcn Mist system and make AI-generated UI inconsistent.",
        alternative:
          "Choose the closest variant/size, or add a new tokenized variant intentionally in button.tsx and design.md.",
      },
      {
        scenario: "destructive-action-with-vague-label",
        reason:
          "Dangerous actions need explicit labels so users understand the consequence before acting.",
        alternative:
          "Use labels like 'Delete workspace' or 'Revoke access' and pair with confirmation UI when appropriate.",
      },
    ],
  },

  composition: {
    slots: {
      root: {
        required: true,
        description:
          "The rendered button element or Slot.Root when asChild is true. Carries data-slot, data-variant, data-size, state classes, and event props.",
      },
      label: {
        required: false,
        description:
          "Visible text label. Use concise verb-first copy such as 'Save', 'Create project', or 'Delete key'.",
      },
      icon: {
        required: false,
        description:
          "Optional Lucide icon before or after the label. Use data-icon='inline-start' or data-icon='inline-end' when padding should tighten around the icon.",
      },
    },

    nestedComponents: ["Slot.Root"],

    commonPartners: [
      "DialogFooter",
      "AlertDialogAction",
      "AlertDialogCancel",
      "DropdownMenuTrigger",
      "PopoverTrigger",
      "TooltipTrigger",
      "CardFooter",
      "Field",
      "Input",
      "Form",
      "TableRow",
      "SidebarMenuButton",
    ],

    parentConstraints: [
      "In dialog or alert dialog footers, place the safer or cancel action before the primary/destructive action.",
      "In dense rows or sidebars, prefer ghost or icon sizes to preserve scanability.",
      "In forms, use type='submit' for submit actions and type='button' for non-submit actions when needed.",
      "Do not stretch every button to full width on desktop unless the parent layout is explicitly a mobile or narrow stacked flow.",
    ],
  },

  behavior: {
    states: [
      "default",
      "hover",
      "active",
      "focus-visible",
      "disabled",
      "aria-invalid",
      "aria-expanded",
    ],

    interactions: {
      click: "Triggers the passed onClick handler or native button action.",
      submit: "Submits the closest form when type='submit'.",
      hover: "Shows variant-specific hover color.",
      active:
        "Applies a 1px downward translate for non-popup actions to create tactile feedback.",
      focus:
        "Shows focus-visible border-ring plus a 3px ring-ring/50 outline for keyboard users.",
      disabled:
        "Prevents pointer interaction and lowers opacity to 50 percent.",
      "aria-expanded":
        "Outline, secondary, and ghost variants use expanded-state styling for menu, popover, and disclosure triggers.",
      "aria-invalid":
        "Applies destructive border/ring treatment for validation-linked buttons.",
    },

    responsive: {
      mobile:
        "Inline by default. In stacked mobile forms or drawers, it may become full width via parent layout classes.",
      tablet:
        "Use default or sm sizes in toolbars; keep actions grouped with 8px gaps.",
      desktop:
        "Prefer intrinsic width. Use icon buttons for toolbar density and default/lg buttons for primary workflow actions.",
    },
  },

  accessibility: {
    role:
      "Native button by default. When asChild is true, the child element supplies semantics.",
    keyboardSupport:
      "Native button keyboard behavior: Enter and Space activate. Links rendered through asChild follow link keyboard semantics.",
    screenReader:
      "Announces visible text, aria-label, disabled state, expanded state, and invalid state according to the rendered element.",
    focusManagement:
      "Uses focus-visible border-ring and a 3px ring-ring/50 indicator. Do not remove or weaken focus styles.",
    wcag: "AA",
    requirements: [
      "Icon-only buttons must include aria-label or equivalent accessible text.",
      "Disabled buttons must not be the only way to understand unavailable functionality; pair with helper text when the reason is not obvious.",
      "Destructive actions should use explicit labels and confirmation UI when irreversible.",
    ],
  },

  designSystem: {
    name: "Shadcn Mist",
    source: "design.md",
    tokens: {
      radius: "rounded-4xl pill control",
      typography: "text-sm font-medium / label-md",
      primary: "bg-primary text-primary-foreground",
      focusRing: "focus-visible:ring-[3px] focus-visible:ring-ring/50",
      disabled: "disabled:pointer-events-none disabled:opacity-50",
    },
    guidance:
      "Buttons should feel calm, compact, rounded, and app-first. Avoid one-off colors, oversized marketing CTAs, or custom focus treatments.",
  },

  aiHints: {
    priority: "high",
    keywords: [
      "button",
      "action",
      "cta",
      "submit",
      "save",
      "create",
      "delete",
      "cancel",
      "confirm",
      "trigger",
      "toolbar",
      "icon button",
      "asChild",
      "link button",
    ],
    context:
      "Use Button for user-triggered actions in app UI. Choose exactly one default button per decision area, prefer secondary/outline/ghost for supporting actions, and use asChild when button styling is needed on a semantic link or trigger.",
  },
} as const

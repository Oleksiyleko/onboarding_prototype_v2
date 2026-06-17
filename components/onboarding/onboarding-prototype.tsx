"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  AppleIcon,
  CalendarDaysIcon,
  CheckIcon,
  Clock3Icon,
  CopyIcon,
  EyeIcon,
  LayoutDashboardIcon,
  LinkIcon,
  LockKeyholeIcon,
  MailIcon,
  PlusIcon,
  Settings2Icon,
  UserRoundIcon,
  UsersIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type StepId =
  | "start"
  | "signup"
  | "role"
  | "calendar"
  | "availability"
  | "event"
  | "booking"
  | "team"
  | "invite"
  | "dashboard"
  | "done"

type Role = "founder" | "sales" | "recruiting" | "support"
type CalendarProvider = "google" | "outlook" | "apple"
type Duration = "15" | "30" | "60"
type WorkingHours = Record<string, { from: string; to: string }>
type TransitionDirection = "forward" | "backward"
type TransitionPhase = "idle" | "exit" | "enter"

type PrototypeState = {
  name: string
  email: string
  password: string
  termsAccepted: boolean
  role: Role
  calendar: CalendarProvider
  timezone: string
  days: string[]
  workingHours: WorkingHours
  duration: Duration
  eventName: string
  bookingSlug: string
  bufferEnabled: boolean
  inviteTeam: boolean | null
  invites: string[]
  note: string
}

const initialState: PrototypeState = {
  name: "Marta Kovalenko",
  email: "marta@northstar.so",
  password: "",
  termsAccepted: false,
  role: "founder",
  calendar: "google",
  timezone: "Europe/Kyiv",
  days: ["Mon", "Tue", "Wed", "Thu"],
  workingHours: {
    Mon: { from: "09:00", to: "17:00" },
    Tue: { from: "09:00", to: "17:00" },
    Wed: { from: "09:00", to: "17:00" },
    Thu: { from: "09:00", to: "17:00" },
    Fri: { from: "10:00", to: "15:00" },
    Sat: { from: "10:00", to: "14:00" },
    Sun: { from: "10:00", to: "14:00" },
  },
  duration: "30",
  eventName: "Discovery call",
  bookingSlug: "marta",
  bufferEnabled: true,
  inviteTeam: null,
  invites: ["olena@northstar.so", "denys@northstar.so"],
  note: "Bring context about the team workflow.",
}

const stepOrder: StepId[] = [
  "start",
  "signup",
  "role",
  "calendar",
  "availability",
  "event",
  "booking",
  "team",
  "invite",
  "dashboard",
  "done",
]

const flowSteps: Array<{
  id: StepId
  label: string
  shortLabel: string
  eyebrow: string
  icon: React.ComponentType<{ className?: string }>
}> = [
  {
    id: "start",
    label: "Start",
    shortLabel: "Start",
    eyebrow: "Welcome",
    icon: CalendarDaysIcon,
  },
  {
    id: "signup",
    label: "Sign up",
    shortLabel: "Sign up",
    eyebrow: "Email / Google",
    icon: MailIcon,
  },
  {
    id: "role",
    label: "What is your role?",
    shortLabel: "Role",
    eyebrow: "Personalize",
    icon: UserRoundIcon,
  },
  {
    id: "calendar",
    label: "Connect calendar",
    shortLabel: "Calendar",
    eyebrow: "Google / Outlook / Apple",
    icon: CalendarDaysIcon,
  },
  {
    id: "availability",
    label: "Set availability",
    shortLabel: "Hours",
    eyebrow: "Timezone",
    icon: Clock3Icon,
  },
  {
    id: "event",
    label: "Create event type",
    shortLabel: "Event",
    eyebrow: "15 / 30 / 60",
    icon: Settings2Icon,
  },
  {
    id: "booking",
    label: "Customize booking",
    shortLabel: "Booking",
    eyebrow: "linkcal.com/you",
    icon: LinkIcon,
  },
  {
    id: "team",
    label: "Invite team?",
    shortLabel: "Team?",
    eyebrow: "Decision",
    icon: UsersIcon,
  },
  {
    id: "invite",
    label: "Invite team members",
    shortLabel: "Invite",
    eyebrow: "Optional",
    icon: UsersIcon,
  },
  {
    id: "dashboard",
    label: "Dashboard",
    shortLabel: "Dashboard",
    eyebrow: "Ready",
    icon: LayoutDashboardIcon,
  },
  {
    id: "done",
    label: "Done",
    shortLabel: "Done",
    eyebrow: "Complete",
    icon: CheckIcon,
  },
]

const roleOptions: Array<{
  value: Role
  label: string
  description: string
}> = [
  {
    value: "founder",
    label: "Founder / Operator",
    description: "Lean defaults, fast setup, fewer scheduling interruptions.",
  },
  {
    value: "sales",
    label: "Sales",
    description: "Prospect calls with protected focus time and clear routing.",
  },
  {
    value: "recruiting",
    label: "Recruiting",
    description: "Interview slots across calendars, teams, and time zones.",
  },
  {
    value: "support",
    label: "Customer success",
    description: "Office hours, onboarding sessions, and repeatable calls.",
  },
]

const calendarOptions: Array<{
  value: CalendarProvider
  label: string
  description: string
}> = [
  {
    value: "google",
    label: "Google Calendar",
    description: "Workspace calendars, shared availability, and quick auth.",
  },
  {
    value: "outlook",
    label: "Outlook",
    description: "Microsoft 365 calendars and enterprise availability.",
  },
  {
    value: "apple",
    label: "Apple Calendar",
    description: "Personal iCloud scheduling with a lightweight setup.",
  },
]

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const weekdayLabels: Record<string, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
}
const durations: Duration[] = ["15", "30", "60"]
const timezoneOptions = [
  { value: "Europe/Kyiv", label: "Europe/Kyiv", offset: "UTC+03:00" },
  { value: "Europe/London", label: "Europe/London", offset: "UTC+01:00" },
  { value: "America/New_York", label: "America/New York", offset: "UTC-04:00" },
  { value: "America/Los_Angeles", label: "America/Los Angeles", offset: "UTC-07:00" },
]

function getNextStep(current: StepId, state: PrototypeState): StepId {
  if (current === "team") {
    return state.inviteTeam === false ? "dashboard" : "invite"
  }

  if (current === "invite") return "dashboard"
  if (current === "dashboard") return "done"

  const index = stepOrder.indexOf(current)
  return stepOrder[Math.min(index + 1, stepOrder.length - 1)]
}

function getPreviousStep(current: StepId): StepId {
  const index = stepOrder.indexOf(current)
  return stepOrder[Math.max(index - 1, 0)]
}

function getCardTransitionStyle(
  phase: TransitionPhase,
  direction: TransitionDirection
): React.CSSProperties {
  if (phase === "exit") {
    return {
      opacity: 0,
      transform: `translateX(${direction === "forward" ? -16 : 16}px)`,
    }
  }

  if (phase === "enter") {
    return {
      opacity: 0,
      transform: `translateX(${direction === "forward" ? 16 : -16}px)`,
    }
  }

  return {
    opacity: 1,
    transform: "translateX(0)",
  }
}

export function OnboardingPrototype() {
  const [activeStep, setActiveStep] = React.useState<StepId>("start")
  const [state, setState] = React.useState<PrototypeState>(initialState)
  const [transitionPhase, setTransitionPhase] =
    React.useState<TransitionPhase>("idle")
  const [transitionDirection, setTransitionDirection] =
    React.useState<TransitionDirection>("forward")
  const exitTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const enterTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const activeStepIndex = stepOrder.indexOf(activeStep)

  React.useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current)
      }
      if (enterTimerRef.current) {
        clearTimeout(enterTimerRef.current)
      }
    }
  }, [])

  function updateState(nextState: Partial<PrototypeState>) {
    setState((current) => ({ ...current, ...nextState }))
  }

  function goToStep(nextStep: StepId) {
    if (activeStep === nextStep || transitionPhase !== "idle") {
      return
    }

    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current)
    }
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current)
    }

    const nextStepIndex = stepOrder.indexOf(nextStep)
    const direction =
      nextStepIndex >= activeStepIndex ? "forward" : "backward"

    setTransitionDirection(direction)
    setTransitionPhase("exit")

    exitTimerRef.current = setTimeout(() => {
      setActiveStep(nextStep)
      setTransitionPhase("enter")

      enterTimerRef.current = setTimeout(() => {
        setTransitionPhase("idle")
      }, 24)
    }, 180)
  }

  function next() {
    goToStep(getNextStep(activeStep, state))
  }

  function back() {
    goToStep(getPreviousStep(activeStep))
  }

  function chooseInviteTeam(inviteTeam: boolean) {
    updateState({ inviteTeam })
    goToStep(inviteTeam ? "invite" : "dashboard")
  }

  return (
    <main className="dark min-h-svh overflow-x-clip bg-background text-foreground">
      <div className="mx-auto flex min-h-svh w-full max-w-[1440px] flex-col gap-4">
        <header className="relative w-full border-b border-border bg-background px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
          <div className="max-w-3xl">
            <div className="space-y-1">
              <h1 className="text-sm font-medium tracking-normal sm:text-base">
                LinkCal onboarding
              </h1>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="onboarding-header-aurora pointer-events-none absolute inset-x-0 top-full h-[21rem] overflow-hidden blur-xl"
            style={{
              animation: "onboarding-header-aurora 4s ease-in-out infinite alternate",
              background:
                "radial-gradient(42% 140% at 16% 0%, rgba(245, 158, 11, 0.28), transparent 58%), radial-gradient(48% 145% at 42% 0%, rgba(34, 197, 94, 0.25), transparent 60%), radial-gradient(46% 150% at 70% 0%, rgba(0, 184, 219, 0.34), transparent 62%), radial-gradient(34% 130% at 92% 0%, rgba(59, 130, 246, 0.25), transparent 56%)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "170% 100%, 170% 100%, 170% 100%, 170% 100%",
              maskImage:
                "radial-gradient(ellipse 58% 100% at 50% 0%, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.82) 34%, transparent 76%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 58% 100% at 50% 0%, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.82) 34%, transparent 76%)",
            }}
          />
        </header>

        <div className="px-4 sm:px-6 lg:px-8">
          <MobileStepProgress activeStepIndex={activeStepIndex} />
        </div>

        <div className="px-4 sm:px-6 lg:px-8">
          <HorizontalStepper
            activeStep={activeStep}
            activeStepIndex={activeStepIndex}
            inviteTeam={state.inviteTeam}
            onStepChange={goToStep}
          />
        </div>

        <section className="grid w-full justify-items-center gap-4 overflow-hidden px-4 sm:px-6 lg:px-8">
          <Card
            key={activeStep}
            className="w-full max-w-[880px] transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none"
            style={getCardTransitionStyle(
              transitionPhase,
              transitionDirection
            )}
          >
            <CardContent className="flex flex-col gap-8">
              <StepContent
                activeStep={activeStep}
                state={state}
                updateState={updateState}
                next={next}
                chooseInviteTeam={chooseInviteTeam}
              />

              {activeStep !== "start" &&
              activeStep !== "signup" &&
              activeStep !== "team" ? (
                <div className="flex items-center gap-3 border-t border-border pt-4 sm:justify-between">
                  <Button
                    variant="outline"
                    className="w-fit shrink-0"
                    onClick={back}
                  >
                    <ArrowLeftIcon data-icon="inline-start" />
                    Back
                  </Button>

                  <div className="flex flex-1 justify-end sm:flex-none">
                    {activeStep !== "done" ? (
                      <Button className="w-full sm:w-auto" onClick={next}>
                        Continue
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    ) : (
                      <Button
                        className="w-full sm:w-auto"
                        onClick={() => goToStep("start")}
                      >
                        Restart
                      </Button>
                    )}
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}

function MobileStepProgress({
  activeStepIndex,
}: {
  activeStepIndex: number
}) {
  const progress = ((activeStepIndex + 1) / flowSteps.length) * 100

  return (
    <section className="space-y-2 md:hidden">
      <p className="text-sm font-medium text-foreground">
        Step {activeStepIndex + 1} of {flowSteps.length}
      </p>
      <div
        className="h-1 overflow-hidden rounded-full bg-border"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={flowSteps.length}
        aria-valuenow={activeStepIndex + 1}
        aria-label="Onboarding progress"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  )
}

function HorizontalStepper({
  activeStep,
  activeStepIndex,
  inviteTeam,
  onStepChange,
}: {
  activeStep: StepId
  activeStepIndex: number
  inviteTeam: boolean | null
  onStepChange: (step: StepId) => void
}) {
  return (
    <section className="hidden py-2 md:block">
      <div className="overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ol className="grid min-w-[1080px] grid-cols-11 items-start">
          {flowSteps.map((step, index) => {
            const isActive = step.id === activeStep
            const isDone = index < activeStepIndex
            const isInviteSkipped = step.id === "invite" && inviteTeam === false
            const isDecision = step.id === "team"

            return (
              <li key={step.id} className="relative flex justify-center px-1">
                {index > 0 ? (
                  <span
                    className={cn(
                      "absolute left-0 top-5 h-px w-1/2 bg-border",
                      index <= activeStepIndex && "bg-primary",
                      isInviteSkipped && "bg-border"
                    )}
                  />
                ) : null}
                {index < flowSteps.length - 1 ? (
                  <span
                    className={cn(
                      "absolute right-0 top-5 h-px w-1/2 bg-border",
                      index < activeStepIndex && "bg-primary",
                      isDecision &&
                        inviteTeam === false &&
                        activeStepIndex > index &&
                        "bg-muted-foreground/60"
                    )}
                  />
                ) : null}

                <button
                  type="button"
                  onClick={() => onStepChange(step.id)}
                  className={cn(
                    "group relative z-10 flex w-full min-w-0 flex-col items-center gap-2 rounded-xl px-2 py-1.5 text-center transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    isInviteSkipped && "opacity-55"
                  )}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`${index + 1}. ${step.label}`}
                >
                  <span
                    className={cn(
                      "grid size-10 place-items-center rounded-full border border-border bg-background text-sm font-medium text-muted-foreground transition-colors",
                      (isActive || isDone) &&
                        "border-primary text-primary ring-2 ring-primary/30",
                      isActive && "bg-primary text-primary-foreground"
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="max-w-24 truncate text-xs font-medium leading-tight text-foreground">
                    {isInviteSkipped ? "Invite" : step.shortLabel}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function StepContent({
  activeStep,
  state,
  updateState,
  next,
  chooseInviteTeam,
}: {
  activeStep: StepId
  state: PrototypeState
  updateState: (nextState: Partial<PrototypeState>) => void
  next: () => void
  chooseInviteTeam: (inviteTeam: boolean) => void
}) {
  if (activeStep === "start") {
    const features = [
      {
        title: "Automated slots",
        description: "Double-booking prevention checks.",
      },
      {
        title: "Custom bio linking",
        description: "Polished minimal booking flow.",
      },
      {
        title: "Smart email sync",
        description: "Automatic notification loops.",
      },
      {
        title: "Collaborative bridges",
        description: "Shared pools and team scheduling.",
      },
    ]

    return (
      <div className="grid place-items-center py-6">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center">
          <div className="grid size-14 place-items-center rounded-full border border-primary/20 bg-primary/10 text-primary">
            <CalendarDaysIcon className="size-7" />
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl font-medium tracking-normal sm:text-4xl">
              Welcome to Linkcal
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Your universal scheduling workspace. Reclaim control of your
              calendar with simple, elegant automated dispatch flows.
            </p>
          </div>

          <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <Item
                key={feature.title}
                variant="muted"
                size="default"
                className="items-start text-left"
              >
                <ItemMedia variant="icon" className="text-primary">
                  <CheckIcon className="size-4" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{feature.title}</ItemTitle>
                  <ItemDescription className="text-xs leading-5">
                    {feature.description}
                  </ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </div>

          <Button className="min-w-60" onClick={next}>
            Start onboarding
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    )
  }

  if (activeStep === "signup") {
    return (
      <div className="grid justify-items-center py-2">
        <form
          className="grid w-full max-w-xl gap-6"
          onSubmit={(event) => {
            event.preventDefault()
            next()
          }}
        >
          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-3xl font-medium tracking-normal sm:text-4xl">
              Get started now
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              Create your LinkCal account to continue setup.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button type="button" variant="outline" onClick={next}>
              <span className="inline-flex size-4 items-center justify-center text-sm font-medium">
                G
              </span>
              Sign up with Google
            </Button>
            <Button type="button" variant="outline" onClick={next}>
              <AppleIcon data-icon="inline-start" />
              Sign up with Apple
            </Button>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs text-muted-foreground">
            <Separator />
            <span>or</span>
            <Separator />
          </div>

          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="onboarding-name">Name</Label>
              <Input
                id="onboarding-name"
                value={state.name}
                onChange={(event) => updateState({ name: event.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="onboarding-email">Email address</Label>
              <Input
                id="onboarding-email"
                type="email"
                value={state.email}
                onChange={(event) => updateState({ email: event.target.value })}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="onboarding-password">Password</Label>
                <span className="text-xs text-muted-foreground">
                  min 8 chars
                </span>
              </div>
              <div className="relative">
                <LockKeyholeIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="onboarding-password"
                  type="password"
                  value={state.password}
                  placeholder="Create a password"
                  className="pl-10 pr-11"
                  onChange={(event) =>
                    updateState({ password: event.target.value })
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2"
                  aria-label="Show password"
                >
                  <EyeIcon />
                </Button>
              </div>
            </div>
          </div>

          <Label
            htmlFor="onboarding-terms"
            className="flex cursor-pointer items-start gap-3 text-sm leading-6"
          >
            <Checkbox
              id="onboarding-terms"
              checked={state.termsAccepted}
              onCheckedChange={(checked) =>
                updateState({ termsAccepted: checked === true })
              }
            />
            <span>
              I agree to the{" "}
              <span className="font-medium text-foreground underline underline-offset-4">
                Terms & Privacy
              </span>
            </span>
          </Label>

          <Button type="submit" className="w-full">
            Create account
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </form>
      </div>
    )
  }

  if (activeStep === "role") {
    return (
      <div className="space-y-6">
        <StepIntro
          title="What is your role?"
          description="Role selection changes defaults and examples while keeping the screen easy to scan."
        />

        <RadioGroup
          value={state.role}
          onValueChange={(value) => updateState({ role: value as Role })}
          className="grid gap-3 md:grid-cols-2"
        >
          {roleOptions.map((role) => (
            <Label
              key={role.value}
              htmlFor={`role-${role.value}`}
              className={cn(
                "flex cursor-pointer gap-3 rounded-2xl border border-border bg-background/40 p-4 transition-colors hover:bg-muted",
                state.role === role.value && "border-primary bg-muted"
              )}
            >
              <RadioGroupItem id={`role-${role.value}`} value={role.value} />
              <span>
                <span className="block font-medium">{role.label}</span>
                <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                  {role.description}
                </span>
              </span>
            </Label>
          ))}
        </RadioGroup>
      </div>
    )
  }

  if (activeStep === "calendar") {
    return (
      <div className="space-y-6">
        <StepIntro
          title="Connect calendar"
          description="Pick the calendar source that will power conflict checks and availability."
        />

        <RadioGroup
          value={state.calendar}
          onValueChange={(value) =>
            updateState({ calendar: value as CalendarProvider })
          }
          className="grid gap-3"
        >
          {calendarOptions.map((calendar) => (
            <Label
              key={calendar.value}
              htmlFor={`calendar-${calendar.value}`}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-background/40 p-4 transition-colors hover:bg-muted",
                state.calendar === calendar.value && "border-primary bg-muted"
              )}
            >
              <RadioGroupItem
                id={`calendar-${calendar.value}`}
                value={calendar.value}
              />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{calendar.label}</span>
                <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                  {calendar.description}
                </span>
              </span>
              {state.calendar === calendar.value ? (
                <Badge>Connected</Badge>
              ) : null}
            </Label>
          ))}
        </RadioGroup>
      </div>
    )
  }

  if (activeStep === "availability") {
    function toggleDay(day: string, checked: boolean) {
      updateState({
        days: checked
          ? Array.from(new Set([...state.days, day]))
          : state.days.filter((item) => item !== day),
      })
    }

    function updateWorkingHours(
      day: string,
      field: "from" | "to",
      value: string
    ) {
      updateState({
        workingHours: {
          ...state.workingHours,
          [day]: {
            ...state.workingHours[day],
            [field]: value,
          },
        },
      })
    }

    return (
      <div className="space-y-6">
        <StepIntro
          title="Set availability"
          description="Keep the core setup to timezone, working hours, and available days."
        />

        <div className="space-y-2">
          <Label htmlFor="timezone">Timezone</Label>
          <NativeSelect
            id="timezone"
            className="w-full"
            value={state.timezone}
            onChange={(event) => updateState({ timezone: event.target.value })}
          >
            {timezoneOptions.map((timezone) => (
              <NativeSelectOption key={timezone.value} value={timezone.value}>
                {timezone.label} - {timezone.offset}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="space-y-3">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <Label>Available days</Label>
            <span className="text-xs text-muted-foreground">
              Toggle a day, then set working hours from and to.
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-muted/30">
            <Table className="table-fixed">
              <colgroup>
                <col className="w-[52%]" />
                <col className="w-[24%]" />
                <col className="w-[24%]" />
              </colgroup>
              <TableBody>
                {weekdays.map((day) => {
                  const checked = state.days.includes(day)
                  const hours = state.workingHours[day] ?? {
                    from: "09:00",
                    to: "17:00",
                  }

                  return (
                    <TableRow
                      key={day}
                      className={cn(
                        "bg-muted/40 hover:bg-muted/60",
                        !checked && "bg-background/20 opacity-70"
                      )}
                    >
                      <TableCell className="align-middle">
                        <div className="flex items-center gap-3">
                          <Switch
                            checked={checked}
                            onCheckedChange={(nextChecked) =>
                              toggleDay(day, nextChecked)
                            }
                            aria-label={`Enable ${day}`}
                          />
                          <span className="font-medium">
                            {weekdayLabels[day]}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="align-middle">
                        <div className="flex items-center gap-2">
                          <Label
                            htmlFor={`hours-${day}-from`}
                            className="shrink-0 text-xs text-muted-foreground"
                          >
                            From
                          </Label>
                          <Input
                            id={`hours-${day}-from`}
                            type="time"
                            className="min-w-0 flex-1"
                            value={hours.from}
                            disabled={!checked}
                            onChange={(event) =>
                              updateWorkingHours(
                                day,
                                "from",
                                event.target.value
                              )
                            }
                          />
                        </div>
                      </TableCell>
                      <TableCell className="align-middle">
                        <div className="flex items-center gap-2">
                          <Label
                            htmlFor={`hours-${day}-to`}
                            className="shrink-0 text-xs text-muted-foreground"
                          >
                            To
                          </Label>
                          <Input
                            id={`hours-${day}-to`}
                            type="time"
                            className="min-w-0 flex-1"
                            value={hours.to}
                            disabled={!checked}
                            onChange={(event) =>
                              updateWorkingHours(day, "to", event.target.value)
                            }
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    )
  }

  if (activeStep === "event") {
    return (
      <div className="space-y-6">
        <StepIntro
          title="Create event type"
          description="Choose a duration and name the first booking experience."
        />

        <div className="space-y-2">
          <Label htmlFor="event-name">Event name</Label>
          <Input
            id="event-name"
            value={state.eventName}
            onChange={(event) => updateState({ eventName: event.target.value })}
          />
        </div>

        <RadioGroup
          value={state.duration}
          onValueChange={(value) => updateState({ duration: value as Duration })}
          className="grid gap-3 sm:grid-cols-3"
        >
          {durations.map((duration) => (
            <Label
              key={duration}
              htmlFor={`duration-${duration}`}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-2xl border border-border bg-background/40 p-4 transition-colors hover:bg-muted",
                state.duration === duration && "border-primary bg-muted"
              )}
            >
              <RadioGroupItem
                id={`duration-${duration}`}
                value={duration}
              />
              <span>
                <span className="block text-2xl font-medium leading-none">
                  {duration}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  minutes
                </span>
              </span>
            </Label>
          ))}
        </RadioGroup>
      </div>
    )
  }

  if (activeStep === "booking") {
    return (
      <div className="space-y-6">
        <StepIntro
          title="Customize booking"
          description="Create a memorable public link and set the meeting note."
        />

        <div className="space-y-2">
          <Label htmlFor="booking-slug">Booking link</Label>
          <div className="flex rounded-4xl border border-input bg-input/30">
            <span className="flex shrink-0 items-center pl-4 text-sm text-muted-foreground">
              linkcal.com/
            </span>
            <Input
              id="booking-slug"
              value={state.bookingSlug}
              onChange={(event) =>
                updateState({
                  bookingSlug: event.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9-]/g, ""),
                })
              }
              className="border-0 bg-transparent pl-0 shadow-none focus-visible:ring-0"
            />
            <Button variant="ghost" size="icon" aria-label="Copy booking link">
              <CopyIcon />
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="booking-note">Booking note</Label>
          <Textarea
            id="booking-note"
            value={state.note}
            onChange={(event) => updateState({ note: event.target.value })}
          />
        </div>

        <Label className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background/40 p-4">
          <span>
            <span className="block font-medium">Add a 10 minute buffer</span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Protect focus time between calls.
            </span>
          </span>
          <Switch
            checked={state.bufferEnabled}
            onCheckedChange={(checked) =>
              updateState({ bufferEnabled: checked })
            }
          />
        </Label>
      </div>
    )
  }

  if (activeStep === "team") {
    return (
      <div className="grid justify-items-center py-4 text-center">
        <div className="flex w-full max-w-xl flex-col items-center gap-7">
          <div className="grid size-14 place-items-center rounded-full border border-primary/20 bg-primary/10 text-primary">
            <UsersIcon className="size-7" />
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-medium tracking-normal sm:text-3xl">
              Are you booking for a Team?
            </h2>
            <p className="mx-auto max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
              Assign multi-user pools, lead router channels, or complex
              cross-calendar sync boards.
            </p>
          </div>

          <p className="max-w-lg text-sm leading-6 text-muted-foreground">
            Scale beyond single availability scopes. You can invite co-workers
            to streamline team screenings. Would you like to set up invitations
            now?
          </p>

          <div className="grid w-full max-w-md gap-3 sm:grid-cols-2">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => chooseInviteTeam(false)}
            >
              No, skip team setup
            </Button>
            <Button className="w-full" onClick={() => chooseInviteTeam(true)}>
              Yes, invite colleagues
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (activeStep === "invite") {
    return (
      <div className="space-y-6">
        <StepIntro
          title="Invite team members"
          description="A short optional branch with email rows and pending member state."
        />

        <div className="grid gap-3">
          {state.invites.map((invite, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                aria-label={`Invite email ${index + 1}`}
                value={invite}
                onChange={(event) => {
                  const invites = [...state.invites]
                  invites[index] = event.target.value
                  updateState({ invites })
                }}
              />
              <Badge variant="outline" className="h-9">
                Member
              </Badge>
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          className="w-fit"
          onClick={() => updateState({ invites: [...state.invites, ""] })}
        >
          <PlusIcon data-icon="inline-start" />
          Add teammate
        </Button>
      </div>
    )
  }

  if (activeStep === "dashboard") {
    return (
      <div className="space-y-6">
        <StepIntro
          title="Dashboard"
          description="The setup lands on a useful first dashboard with the booking link and next actions."
        />

        <div className="grid gap-3 md:grid-cols-3">
          <MetricTile label="Event" value={state.eventName} />
          <MetricTile label="Duration" value={`${state.duration} min`} />
          <MetricTile
            label="Team"
            value={
              state.inviteTeam
                ? `${state.invites.filter(Boolean).length} invited`
                : "Solo"
            }
          />
        </div>

        <Item variant="muted" size="default">
          <ItemContent>
            <ItemTitle>Public booking link</ItemTitle>
            <ItemDescription className="truncate">
              linkcal.com/{state.bookingSlug || "you"}
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline">Share</Button>
          </ItemActions>
        </Item>
      </div>
    )
  }

  return (
    <div className="grid place-items-center py-12 text-center">
      <div className="max-w-md space-y-4">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
          <CheckIcon className="size-7" />
        </div>
        <StepIntro
          title="Onboarding complete"
          description="The prototype ends after the dashboard handoff, matching the final Done node in the provided flow."
          centered
        />
      </div>
    </div>
  )
}

function StepIntro({
  title,
  description,
  centered,
}: {
  title: string
  description: string
  centered?: boolean
}) {
  return (
    <div className={cn("space-y-2", centered && "text-center")}>
      <h3 className="text-2xl font-medium tracking-normal sm:text-3xl">
        {title}
      </h3>
      <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

function MetricTile({ label, value }: { label: string; value: string }) {
  return (
    <Item variant="muted" size="default" className="items-stretch">
      <ItemContent>
        <ItemDescription className="text-xs font-medium">
          {label}
        </ItemDescription>
        <ItemTitle className="truncate text-lg">{value}</ItemTitle>
      </ItemContent>
    </Item>
  )
}

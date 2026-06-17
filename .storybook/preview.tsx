import type { Preview } from "@storybook/nextjs-vite"
import { Geist_Mono, Noto_Sans } from "next/font/google"

import "../app/globals.css"
import { cn } from "@/lib/utils"

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const preview: Preview = {
  decorators: [
    (Story) => (
      <div
        className={cn(
          "min-h-svh font-sans antialiased",
          fontMono.variable,
          notoSans.variable
        )}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
}

export default preview

# shadcn/ui + React Hook Form + Zod Migration Plan

## Overview

This plan outlines the migration from the current Formik + Yup setup to a modern component system using **shadcn/ui**, **React Hook Form**, and **Zod**. The goal is to establish a proper component library while preserving the retro-futuristic DOS/terminal aesthetic.

---

## Current State Analysis

### Form Implementation
- **Single form location:** `src/components/Email.tsx`
- **Current stack:** Formik + Yup + EmailJS
- **Fields:** name (text), email (email), message (textarea)
- **Features:** Modal with backdrop, validation errors, loading state, success animation

### Styling System
- **CSS Variables:** Theme-aware colors (`--terminal-color`, `--theme-bg`, `--glow-color`, etc.)
- **Theme variants:** default, green, amber, blue (via `data-theme` attribute)
- **Custom effects:** Glassmorphism, glow shadows, CRT overlay, scanlines
- **Fonts:** DOS (monospace), IBM Plex Mono (display)
- **Animation:** Framer Motion variants in `src/lib/animations.ts`

### Key CSS Classes to Preserve
```css
.glass                /* Glassmorphism backdrop */
.text-glow            /* Phosphor text glow */
.hover-glow           /* Interactive glow on hover */
.shadow-glow-*        /* Box shadow glow variants */
.font-dos             /* Terminal font */
.font-display         /* Display font */
```

---

## Migration Strategy

### Phase 1: Setup & Configuration

#### 1.1 Install Dependencies
```bash
# Remove old form libraries
npm uninstall formik yup

# Install shadcn/ui dependencies (with legacy-peer-deps for React 19)
npx --legacy-peer-deps shadcn@latest init

# Install form dependencies
npm install react-hook-form zod @hookform/resolvers
```

#### 1.2 shadcn/ui Initialization Choices
When running `npx shadcn@latest init`, select:
- **Style:** New York (cleaner, more customizable)
- **Base color:** Zinc (neutral, won't conflict with terminal colors)
- **CSS variables:** Yes (CRITICAL - matches existing theming approach)
- **tailwind.config.ts location:** `./tailwind.config.ts`
- **Components directory:** `@/components/ui`
- **Utilities location:** `@/lib/utils`

#### 1.3 Expected File Changes
```
NEW FILES:
├── components.json              # shadcn CLI config
├── src/components/ui/           # shadcn components folder
│   ├── button.tsx
│   ├── form.tsx
│   ├── input.tsx
│   ├── textarea.tsx
│   └── label.tsx
├── src/lib/utils.ts             # cn() utility function
└── src/lib/schemas.ts           # Zod validation schemas

MODIFIED FILES:
├── tailwind.config.ts           # Extended for shadcn
├── src/app/globals.css          # Additional CSS variables
└── src/components/Email.tsx     # Refactored to use new system
```

---

### Phase 2: CSS Variable Integration

#### 2.1 Merge shadcn Variables with Terminal Theme

Add to `src/app/globals.css` (integrate with existing theme system):

```css
/* ============================================
   SHADCN/UI BASE VARIABLES
   Mapped to terminal theme for consistency
   ============================================ */

@layer base {
  :root {
    /* shadcn base - mapped to terminal theme */
    --background: 245 245 244;        /* theme-light-bg */
    --foreground: 12 10 9;            /* theme-light-text */

    --card: 245 245 244;
    --card-foreground: 12 10 9;

    --popover: 245 245 244;
    --popover-foreground: 12 10 9;

    --primary: 12 10 9;               /* Main action color */
    --primary-foreground: 245 245 244;

    --secondary: 231 229 228;         /* theme-light-button */
    --secondary-foreground: 12 10 9;

    --muted: 231 229 228;
    --muted-foreground: 115 115 115;

    --accent: 255 176 0;              /* theme-amber for accent */
    --accent-foreground: 12 10 9;

    --destructive: 239 68 68;
    --destructive-foreground: 255 255 255;

    --border: 214 211 209;
    --input: 214 211 209;
    --ring: 12 10 9;

    --radius: 0rem;                   /* Square corners for DOS aesthetic */
  }

  .dark,
  [data-theme="green"],
  [data-theme="amber"],
  [data-theme="blue"] {
    --background: 12 10 9;            /* theme-dark-bg */
    --foreground: 245 245 244;        /* theme-dark-text */

    --card: 12 10 9;
    --card-foreground: 245 245 244;

    --popover: 12 10 9;
    --popover-foreground: 245 245 244;

    --primary: 245 245 244;
    --primary-foreground: 12 10 9;

    --secondary: 68 64 60;            /* theme-dark-button */
    --secondary-foreground: 245 245 244;

    --muted: 68 64 60;
    --muted-foreground: 163 163 163;

    --border: 68 64 60;
    --input: 68 64 60;
    --ring: 245 245 244;
  }

  /* Theme-specific accents */
  [data-theme="green"] {
    --accent: 50 205 50;              /* theme-green */
    --ring: 50 205 50;
  }

  [data-theme="amber"] {
    --accent: 255 176 0;              /* theme-amber */
    --ring: 255 176 0;
  }

  [data-theme="blue"] {
    --accent: 47 96 243;              /* theme-blue */
    --ring: 47 96 243;
  }
}
```

#### 2.2 Tailwind Config Updates

Extend `tailwind.config.ts`:

```typescript
// Add to theme.extend
borderRadius: {
  lg: "var(--radius)",
  md: "calc(var(--radius) - 2px)",
  sm: "calc(var(--radius) - 4px)",
},
colors: {
  border: "hsl(var(--border))",
  input: "hsl(var(--input))",
  ring: "hsl(var(--ring))",
  background: "hsl(var(--background))",
  foreground: "hsl(var(--foreground))",
  primary: {
    DEFAULT: "hsl(var(--primary))",
    foreground: "hsl(var(--primary-foreground))",
  },
  secondary: {
    DEFAULT: "hsl(var(--secondary))",
    foreground: "hsl(var(--secondary-foreground))",
  },
  destructive: {
    DEFAULT: "hsl(var(--destructive))",
    foreground: "hsl(var(--destructive-foreground))",
  },
  muted: {
    DEFAULT: "hsl(var(--muted))",
    foreground: "hsl(var(--muted-foreground))",
  },
  accent: {
    DEFAULT: "hsl(var(--accent))",
    foreground: "hsl(var(--accent-foreground))",
  },
  popover: {
    DEFAULT: "hsl(var(--popover))",
    foreground: "hsl(var(--popover-foreground))",
  },
  card: {
    DEFAULT: "hsl(var(--card))",
    foreground: "hsl(var(--card-foreground))",
  },
},
```

---

### Phase 3: shadcn Component Installation & Customization

#### 3.1 Add Required Components

```bash
# Form system components
npx shadcn@latest add form
npx shadcn@latest add input
npx shadcn@latest add textarea
npx shadcn@latest add button
npx shadcn@latest add label

# Dialog for modal (replacing custom modal)
npx shadcn@latest add dialog

# Sonner for toasts (shadcn toast is deprecated)
npx shadcn@latest add sonner
```

#### 3.2 Customize Components for Terminal Aesthetic

**`src/components/ui/input.tsx`** - Add terminal styling:

```tsx
import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          // Base styles
          "flex h-10 w-full bg-[var(--theme-bg)] px-3 py-2",
          // Typography
          "font-dos text-[var(--terminal-color)] placeholder:text-[var(--terminal-color)]/40",
          // Border
          "border border-[var(--terminal-color)]/30",
          // Focus state with glow
          "focus:outline-none focus:border-[var(--terminal-color)] focus:shadow-glow-sm",
          // Transitions
          "transition-all duration-200",
          // Disabled
          "disabled:cursor-not-allowed disabled:opacity-50",
          // File input specific
          "file:border-0 file:bg-transparent file:font-dos file:text-sm",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
```

**`src/components/ui/textarea.tsx`** - Add terminal styling:

```tsx
import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          // Base styles
          "flex min-h-[80px] w-full bg-[var(--theme-bg)] px-3 py-2 resize-none",
          // Typography
          "font-dos text-[var(--terminal-color)] placeholder:text-[var(--terminal-color)]/40",
          // Border
          "border border-[var(--terminal-color)]/30",
          // Focus state with glow
          "focus:outline-none focus:border-[var(--terminal-color)] focus:shadow-glow-sm",
          // Transitions
          "transition-all duration-200",
          // Disabled
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
```

**`src/components/ui/button.tsx`** - Terminal-styled button:

```tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  // Base styles - terminal aesthetic
  "inline-flex items-center justify-center font-dos transition-all duration-200 focus:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-[var(--terminal-color)]/50 hover:bg-[var(--terminal-color)] hover:text-[var(--theme-bg)] hover:border-[var(--terminal-color)]",
        destructive:
          "border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white",
        outline:
          "border border-[var(--terminal-color)]/30 hover:bg-[var(--button-bg)]/50 hover-glow hover:border-[var(--terminal-color)]/60",
        secondary:
          "bg-[var(--button-bg)]/50 hover:bg-[var(--button-bg)] hover-glow",
        ghost:
          "hover:bg-[var(--button-bg)]/50 hover-glow",
        link:
          "text-[var(--theme-highlight)] underline-offset-4 hover:underline hover-glow",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

**`src/components/ui/label.tsx`** - Terminal-styled label:

```tsx
import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const labelVariants = cva(
  "text-sm font-dos text-[var(--terminal-color)]/70 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
)

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
    VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants(), className)}
    {...props}
  />
))
Label.displayName = LabelPrimitive.Root.displayName

export { Label }
```

#### 3.3 Dialog Component Customization

**`src/components/ui/dialog.tsx`** - Terminal-styled dialog (customize after installation):

Key customizations to make after running `npx shadcn@latest add dialog`:

```tsx
// In DialogOverlay - replace default with:
className={cn(
  "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm",
  "data-[state=open]:animate-in data-[state=closed]:animate-out",
  "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
  className
)}

// In DialogContent - replace default with:
className={cn(
  "fixed left-[50%] top-[50%] z-50 translate-x-[-50%] translate-y-[-50%]",
  "w-full max-w-xl mx-4 p-6",
  // Terminal styling
  "glass border border-[var(--terminal-color)]/30 shadow-glow",
  // Animations
  "data-[state=open]:animate-in data-[state=closed]:animate-out",
  "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
  "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
  "data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
  "data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
  className
)}

// In DialogTitle - replace default with:
className={cn(
  "font-display text-lg text-glow",
  className
)}

// In DialogClose - add terminal styling:
className={cn(
  "font-dos hover-glow transition-all duration-200 px-2 py-1",
  className
)}
```

#### 3.4 Sonner Toast Configuration

**Step 1: Add Toaster to Layout**

Update `src/app/layout.tsx`:

```tsx
import { Toaster } from "@/components/ui/sonner"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
```

**Step 2: Customize Sonner for Terminal Aesthetic**

**`src/components/ui/sonner.tsx`** - Customize after installation:

```tsx
"use client"

import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:glass group-[.toaster]:border-[var(--terminal-color)]/30 group-[.toaster]:shadow-glow group-[.toaster]:font-dos",
          title: "group-[.toast]:text-[var(--terminal-color)] group-[.toast]:text-glow",
          description: "group-[.toast]:text-[var(--terminal-color)]/70",
          actionButton:
            "group-[.toast]:bg-[var(--terminal-color)] group-[.toast]:text-[var(--theme-bg)] group-[.toast]:font-dos",
          cancelButton:
            "group-[.toast]:bg-[var(--button-bg)] group-[.toast]:text-[var(--terminal-color)] group-[.toast]:font-dos",
          success: "group-[.toast]:border-green-500/50 group-[.toast]:text-green-500",
          error: "group-[.toast]:border-red-500/50 group-[.toast]:text-red-500",
          warning: "group-[.toast]:border-yellow-500/50 group-[.toast]:text-yellow-500",
          info: "group-[.toast]:border-blue-500/50 group-[.toast]:text-blue-500",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
```

**Step 3: Using Toasts**

```tsx
import { toast } from "sonner"

// Success toast
toast.success("Message sent successfully!")

// Error toast
toast.error("ERR: Failed to send message")

// With terminal styling
toast("C:\\> Operation complete", {
  description: "Your message has been transmitted.",
})
```

---

### Phase 4: Create Zod Schemas

#### 4.1 Create Schema File

**`src/lib/schemas.ts`**:

```typescript
import { z } from "zod"

// ============================================
// CONTACT FORM SCHEMA
// Replaces Yup validation from Email.tsx
// ============================================

export const contactFormSchema = z.object({
  from_name: z
    .string()
    .min(1, "ERR: Name required")
    .max(100, "ERR: Name too long"),
  reply_to: z
    .string()
    .min(1, "ERR: Email required")
    .email("ERR: Valid email required"),
  message: z
    .string()
    .min(1, "ERR: Message required")
    .max(5000, "ERR: Message too long"),
})

// Infer TypeScript type from schema
export type ContactFormValues = z.infer<typeof contactFormSchema>

// ============================================
// FUTURE SCHEMAS
// Add additional form schemas here as needed
// ============================================

// Example: Newsletter signup
export const newsletterSchema = z.object({
  email: z.string().email("ERR: Valid email required"),
})

export type NewsletterValues = z.infer<typeof newsletterSchema>
```

---

### Phase 5: Refactor Email Component

#### 5.1 Complete Email.tsx Rewrite (Using Dialog + Sonner)

**`src/components/Email.tsx`** (full replacement):

```tsx
"use client"

import { useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import emailjs from "@emailjs/browser"
import { toast } from "sonner"

import { contactFormSchema, type ContactFormValues } from "@/lib/schemas"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

interface EmailModalProps {
  isOpen: boolean
  onClose: () => void
}

const Email = ({ isOpen, onClose }: EmailModalProps) => {
  const formRef = useRef<HTMLFormElement>(null)
  const [loading, setLoading] = useState(false)

  // Initialize React Hook Form with Zod resolver
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      from_name: "",
      reply_to: "",
      message: "",
    },
    mode: "onBlur", // Validate on blur for better UX
  })

  // Form submission handler
  const onSubmit = async (values: ContactFormValues) => {
    if (!formRef.current) return

    setLoading(true)
    try {
      await emailjs.sendForm(
        "service_jz3d31c",
        "template_sau8r19",
        formRef.current,
        { publicKey: "2CBV5usGCJRMr4WbB" }
      )

      // Success toast
      toast.success("C:\\> Message transmitted", {
        description: "Your message has been sent successfully.",
      })

      // Close dialog and reset form
      onClose()
      form.reset()
    } catch (error) {
      console.error("Email send failed:", error)

      // Error toast
      toast.error("ERR: Transmission failed", {
        description: "Unable to send message. Please try again.",
      })
    } finally {
      setLoading(false)
    }
  }

  // Handle dialog close - reset form when closing
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose()
      form.reset()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>C:\{">"} CONTACT FORM</DialogTitle>
          <DialogClose asChild>
            <Button variant="ghost" className="absolute right-4 top-4 px-2 py-1">
              [X] CLOSE
            </Button>
          </DialogClose>
        </DialogHeader>

        <Form {...form}>
          <form
            ref={formRef}
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="from_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>NAME:</FormLabel>
                  <FormControl>
                    <Input placeholder="_" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="reply_to"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>EMAIL:</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="_" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>MESSAGE:</FormLabel>
                  <FormControl>
                    <Textarea placeholder="_" rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={loading}
              className={`w-full ${loading ? "animate-pulse" : ""}`}
            >
              {loading ? "SENDING..." : "SEND MESSAGE"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default Email
```

**Key Changes from Original:**
- Uses shadcn `Dialog` instead of custom modal with Framer Motion
- Uses `toast` from Sonner instead of inline success state
- Cleaner code - no need for manual escape key handling (Dialog handles it)
- No need for click-outside detection (Dialog handles it)
- Form reset happens on close via `onOpenChange`

---

### Phase 6: Create Utility Functions

#### 6.1 Create cn() Utility

**`src/lib/utils.ts`** (created by shadcn init, verify it exists):

```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

## Implementation Checklist

### Pre-Implementation
- [ ] Commit current state (clean git history)
- [ ] Create feature branch: `git checkout -b feat/shadcn-migration`

### Phase 1: Setup
- [ ] Run `npm uninstall formik yup`
- [ ] Run `npx --legacy-peer-deps shadcn@latest init`
- [ ] Verify `components.json` created correctly
- [ ] Run `npm install react-hook-form zod @hookform/resolvers`

### Phase 2: CSS Variables
- [ ] Add shadcn CSS variables to `globals.css`
- [ ] Map variables to existing terminal theme
- [ ] Update `tailwind.config.ts` with color extensions

### Phase 3: Components
- [ ] Run `npx shadcn@latest add form input textarea button label dialog sonner`
- [ ] Customize `Input` component with terminal styles
- [ ] Customize `Textarea` component with terminal styles
- [ ] Customize `Button` component with terminal variants
- [ ] Customize `Label` component with terminal styles
- [ ] Customize `Dialog` component with glassmorphism and glow
- [ ] Customize `Sonner` toast provider with terminal styling
- [ ] Add `Toaster` to `src/app/layout.tsx`
- [ ] Customize `FormMessage` for terminal error styling

### Phase 4: Schemas
- [ ] Create `src/lib/schemas.ts`
- [ ] Add `contactFormSchema` matching current validation

### Phase 5: Email Refactor
- [ ] Backup current `Email.tsx`
- [ ] Replace with React Hook Form implementation
- [ ] Test form validation
- [ ] Test EmailJS integration
- [ ] Test success/error states
- [ ] Test modal open/close behavior
- [ ] Test keyboard accessibility (Escape key)

### Phase 6: Testing
- [ ] Run `npm run build` - verify no errors
- [ ] Test all themes (default, green, amber, blue)
- [ ] Test mobile responsiveness
- [ ] Test reduced motion preference
- [ ] Cross-browser testing

### Post-Implementation
- [ ] Update any documentation
- [ ] Create PR for review
- [ ] Merge to main

---

## File Structure After Migration

```
src/
├── app/
│   ├── globals.css              # Updated with shadcn variables
│   ├── layout.tsx               # Updated with Toaster from Sonner
│   └── ...
├── components/
│   ├── ui/                      # NEW: shadcn components
│   │   ├── button.tsx           # Terminal-styled button variants
│   │   ├── dialog.tsx           # Terminal-styled modal
│   │   ├── form.tsx             # React Hook Form integration
│   │   ├── input.tsx            # Terminal-styled input
│   │   ├── label.tsx            # Terminal-styled label
│   │   ├── sonner.tsx           # Terminal-styled toast provider
│   │   └── textarea.tsx         # Terminal-styled textarea
│   ├── Email.tsx                # REFACTORED: RHF + Zod + Dialog + Sonner
│   └── ...
├── lib/
│   ├── animations.ts            # Existing
│   ├── schemas.ts               # NEW: Zod validation schemas
│   └── utils.ts                 # NEW: cn() utility function
└── ...

Root:
├── components.json              # NEW: shadcn CLI config
├── tailwind.config.ts           # UPDATED: extended colors/radius
└── package.json                 # UPDATED: new dependencies
```

---

## Dependencies Changes

### Remove
```json
{
  "formik": "^2.4.6",
  "yup": "^1.6.1"
}
```

### Add
```json
{
  "react-hook-form": "^7.x",
  "zod": "^3.x",
  "@hookform/resolvers": "^3.x",
  "@radix-ui/react-dialog": "^1.x",
  "@radix-ui/react-label": "^2.x",
  "@radix-ui/react-slot": "^1.x",
  "sonner": "^1.x",
  "class-variance-authority": "^0.7.x",
  "clsx": "^2.x",
  "tailwind-merge": "^2.x"
}
```

---

## Future Enhancements

Once the base system is in place, consider adding:

1. **Additional forms** - Newsletter signup, search, command palette
2. **Form field variants** - `npx shadcn@latest add select checkbox radio-group switch`
3. **Skeleton loaders** - `npx shadcn@latest add skeleton`
4. **Dropdown menus** - `npx shadcn@latest add dropdown-menu`
5. **Command palette** - `npx shadcn@latest add command` (for terminal-style command search)
6. **Tooltips** - `npx shadcn@latest add tooltip` (for help text)

---

## Notes

- **Preserve terminal aesthetic:** All customizations maintain the DOS/retro-futuristic feel
- **CSS variable compatibility:** shadcn variables work alongside existing theme system
- **No breaking changes:** Same EmailJS integration, same visual appearance
- **Type safety:** Zod provides better TypeScript inference than Yup
- **Bundle size:** React Hook Form is lighter than Formik (~8kb vs ~44kb gzipped)
- **Accessibility:** shadcn components are built on Radix UI with proper ARIA support

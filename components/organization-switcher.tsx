// "use client"

// import { useState } from "react"
// import { useRouter } from "next/navigation"
// import {
//   CaretSortIcon,
//   CheckIcon,
//   PlusCircledIcon,
// } from "@radix-ui/react-icons"

// import { cn } from "@/lib/utils"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Button } from "@/components/ui/button"
// import {
//   Command,
//   CommandEmpty,
//   CommandGroup,
//   CommandInput,
//   CommandItem,
//   CommandList,
//   CommandSeparator,
// } from "@/components/ui/command"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"

// type PopoverTriggerProps = React.ComponentPropsWithoutRef<typeof PopoverTrigger>

// interface OrganizationSwitcherProps extends PopoverTriggerProps {
//   organizations: {
//     id: string
//     slug: string
//     displayName: string
//     logoUrl?: string
//   }[]
//   currentOrgId: string
// }

// export function OrganizationSwitcher({
//   organizations,
//   currentOrgId,
// }: OrganizationSwitcherProps) {
//   const [open, setOpen] = useState(false)
//   const router = useRouter()

//   // const organization = organizations.find((org) => org.id === currentOrgId)!

//   const organization = organizations.find((org) => org.id === currentOrgId) || organizations[0]

//   if(!organization) {
//     return null
//   }

//   return (
//     <Popover open={open} onOpenChange={setOpen}>
//       <PopoverTrigger asChild>
//         <Button
//           variant="outline"
//           role="combobox"
//           aria-expanded={open}
//           aria-label="Select an organization"
//           className={cn(
//             "flex h-12 w-full min-w-[240px] justify-between rounded-xl border border-border bg-field p-2",
//             "hover:border-accent hover:bg-accent/15"
//           )}
//         >
//           <Avatar className="mr-2 size-8 rounded-sm">
//             <AvatarImage
//               src={organization.logoUrl}
//               alt={organization.displayName}
//             />
//             <AvatarFallback className="rounded-sm">
//               {organization.displayName[0].toUpperCase()}
//             </AvatarFallback>
//           </Avatar>
//           <span className="min-w-16 truncate text-left">
//             {organization.displayName}
//           </span>
//           <CaretSortIcon className="ml-auto h-4 w-4 shrink-0 opacity-50" />
//         </Button>
//       </PopoverTrigger>
//       <PopoverContent className="w-[240px] rounded-xl p-0">
//         <Command>
//           <CommandList>
//             <CommandInput placeholder="Search organizations..." />
//             <CommandEmpty>No organization found.</CommandEmpty>

//             <CommandGroup heading="Organizations">
//               {organizations.map((org) => (
//                 <CommandItem
//                   key={org.id}
//                   onSelect={() => {
//                     router.push(
//                       `/api/auth/login?organization=${org.id}&returnTo=/dashboard`
//                     )
//                     setOpen(false)
//                   }}
//                   className="text-sm"
//                 >
//                   <Avatar className="mr-2 size-8 rounded-sm">
//                     <AvatarImage src={org.logoUrl} alt={org.displayName} />
//                     <AvatarFallback className="rounded-sm">
//                       {org.displayName[0].toUpperCase()}
//                     </AvatarFallback>
//                   </Avatar>
//                   <span className="truncate">{org.displayName}</span>
//                   <CheckIcon
//                     className={cn(
//                       "ml-auto h-4 w-4",
//                       organization.slug === org.slug
//                         ? "opacity-100"
//                         : "opacity-0"
//                     )}
//                   />
//                 </CommandItem>
//               ))}
//             </CommandGroup>
//           </CommandList>
//           <CommandSeparator />
//           <CommandList>
//             <CommandGroup>
//               <CommandItem
//                 onSelect={() => {
//                   router.push("/onboarding/create")
//                   setOpen(false)
//                 }}
//                 className="cursor-pointer"
//               >
//                 <PlusCircledIcon className="mr-2 size-4" />
//                 Create Organization
//               </CommandItem>
//             </CommandGroup>
//           </CommandList>
//         </Command>
//       </PopoverContent>
//     </Popover>
//   )
// }

// Update components/organization-switcher.tsx
"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  CaretSortIcon,
  CheckIcon,
  PlusCircledIcon,
} from "@radix-ui/react-icons"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type PopoverTriggerProps = React.ComponentPropsWithoutRef<typeof PopoverTrigger>

interface OrganizationSwitcherProps extends PopoverTriggerProps {
  organizations: {
    id: string
    slug: string
    displayName: string
    logoUrl?: string
  }[]
  currentOrgId: string
}

export function OrganizationSwitcher({
  organizations,
  currentOrgId: propCurrentOrgId,
}: OrganizationSwitcherProps) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  // Get the current organization ID from URL parameters
  const urlOrgId = searchParams.get("org")
  const actualCurrentOrgId = urlOrgId || propCurrentOrgId

  const organization =
    organizations.find((org) => org.id === actualCurrentOrgId) ||
    organizations[0]

  // Auto-redirect to include organization ID if missing
  useEffect(() => {
    if (!urlOrgId && organizations.length > 0) {
      const defaultOrgId = organizations[0].id
      console.log(
        "No org ID in URL, redirecting to:",
        `${pathname}?org=${defaultOrgId}`
      )
      router.replace(`${pathname}?org=${defaultOrgId}`)
    }
  }, [urlOrgId, organizations, router, pathname])

  if (!organization) {
    return null
  }

  const handleOrganizationSelect = (orgId: string) => {
    // Use URL parameters instead of sessionStorage
    const params = new URLSearchParams(searchParams.toString())
    params.set("org", orgId)

    // Navigate to the CURRENT page with the organization parameter
    // This preserves the current page (dashboard, history, etc.)
    router.push(`${pathname}?${params.toString()}`)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="Select an organization"
          className={cn(
            "flex h-12 w-full min-w-[240px] justify-between rounded-xl border border-border bg-field p-2",
            "hover:border-accent hover:bg-accent/15"
          )}
        >
          <Avatar className="mr-2 size-8 rounded-sm">
            <AvatarImage
              src={organization.logoUrl}
              alt={organization.displayName}
            />
            <AvatarFallback className="rounded-sm">
              {organization.displayName[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="min-w-16 truncate text-left">
            {organization.displayName}
          </span>
          <CaretSortIcon className="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[240px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search organization..." />
          <CommandList>
            <CommandEmpty>No organization found.</CommandEmpty>
            <CommandGroup heading="Organizations">
              {organizations.map((org) => (
                <CommandItem
                  key={org.id}
                  onSelect={() => handleOrganizationSelect(org.id)}
                  className="text-sm"
                >
                  <Avatar className="mr-2 size-8 rounded-sm">
                    <AvatarImage src={org.logoUrl} alt={org.displayName} />
                    <AvatarFallback className="rounded-sm">
                      {org.displayName[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="truncate">{org.displayName}</span>
                  <CheckIcon
                    className={cn(
                      "ml-auto h-4 w-4",
                      actualCurrentOrgId === org.id
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandList>
              <CommandGroup>
                <CommandItem
                  onSelect={() => {
                    router.push("/onboarding/create")
                    setOpen(false)
                  }}
                  className="cursor-pointer"
                >
                  <PlusCircledIcon className="mr-2 size-4" />
                  Create Organization
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

// import Link from "next/link"
// import { redirect } from "next/navigation"
// import { UserProvider } from "@auth0/nextjs-auth0/client"
// import { SettingsIcon } from "lucide-react"

// import { appClient, managementClient } from "@/lib/auth0"
// import { Button } from "@/components/ui/button"
// import { Auth0Logo } from "@/components/auth0-logo"
// import { ModeToggle } from "@/components/mode-toggle"
// import { OrganizationSwitcher } from "@/components/organization-switcher"
// import { UserNav } from "@/components/user-nav"

// export default async function DashboardLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   const session = await appClient.getSession()

//   // if the user is not authenticated, redirect to login
//   if (!session?.user) {
//     redirect("/api/auth/login")
//   }

//   const { data: orgs } = await managementClient.users.getUserOrganizations({
//     id: session.user.sub,
//   })

//   // if the user does not belong to any organizations, redirect to onboarding
//   if (!orgs.length) {
//     redirect("/onboarding/create")
//   }

//   return (
//     <UserProvider>
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-2 py-4 sm:px-8">
//         <div className="flex items-center space-x-6">
//           <OrganizationSwitcher
//             organizations={orgs.map((o) => ({
//               id: o.id,
//               slug: o.name,
//               displayName: o.display_name!,
//               logoUrl: o.branding?.logo_url,
//             }))}
//             currentOrgId={session.user.org_id}
//           />

//           <Link
//             href="/dashboard"
//             className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
//           >
//             Home
//           </Link>

//           <Link
//             href="/dashboard/history"
//             className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
//           >
//             History
//           </Link>
//         </div>

//         <div className="flex flex-row gap-x-4">
//           <Button variant="ghost" asChild className="px-2 py-2">
//             <Link href="/dashboard/organization/general">
//               <SettingsIcon className="h-[1.2rem] w-[1.2rem]" />
//             </Link>
//           </Button>
//           <UserNav />
//         </div>
//       </nav>

//       <main className="mx-auto grid min-h-[calc(100svh-164px)] max-w-7xl px-2 sm:px-8 lg:py-6">
//         {children}
//       </main>

//       <footer className="mx-auto max-w-7xl px-2 py-6 sm:px-6 lg:px-8">
//         <div className="flex justify-between">
//           <div className="flex items-center space-x-2">
//             <Auth0Logo className="h-6 w-6" />

//             <div className="font-mono font-semibold">
//               <Link href="/">SaaStart</Link>
//             </div>

//             <div>
//               <Button variant="link" asChild>
//                 <Link href="/">Home</Link>
//               </Button>

//               <Button variant="link" asChild>
//                 <Link
//                   href="https://github.com/auth0-developer-hub/auth0-b2b-saas-starter"
//                   target="_blank"
//                 >
//                   Source
//                 </Link>
//               </Button>
//             </div>
//           </div>

//           <div className="items-center gap-x-2">
//             <ModeToggle />
//           </div>
//         </div>
//       </footer>
//     </UserProvider>
//   )
// }

// Update app/dashboard/layout.tsx
import Link from "next/link"
import { redirect } from "next/navigation"
import { UserProvider } from "@auth0/nextjs-auth0/client"
import { SettingsIcon } from "lucide-react"

import { appClient, managementClient } from "@/lib/auth0"
import { Button } from "@/components/ui/button"
import { Auth0Logo } from "@/components/auth0-logo"
import { ModeToggle } from "@/components/mode-toggle"
import { OrganizationSwitcher } from "@/components/organization-switcher"
import { SettingsLink } from "@/components/settings-link"
import { UserNav } from "@/components/user-nav"
import { DashboardNav } from "@/components/dashboard-nav"

export default async function DashboardLayout({
  children,
  searchParams,
}: Readonly<{
  children: React.ReactNode
  searchParams?: { org?: string }
}>) {
  const session = await appClient.getSession()

  // if the user is not authenticated, redirect to login
  if (!session?.user) {
    redirect("/api/auth/login")
  }

  const { data: orgs } = await managementClient.users.getUserOrganizations({
    id: session.user.sub,
  })

  // if the user does not belong to any organizations, redirect to onboarding
  if (!orgs.length) {
    redirect("/onboarding/create")
  }

  // Get the current organization ID from URL parameter or session
  let currentOrgId = searchParams?.org || session.user.org_id

  if (!currentOrgId && orgs.length > 0) {
    currentOrgId = orgs[0].id
  }

  // Validate that the selected organization exists
  if (currentOrgId && !orgs.some((org) => org.id === currentOrgId)) {
    currentOrgId = orgs[0].id
  }

  // REMOVE THIS LINE - it's causing the infinite redirect:
  // if (!searchParams?.org && currentOrgId) {
  //   redirect(`/dashboard?org=${currentOrgId}`)
  // }

  return (
    <UserProvider>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-2 py-4 sm:px-8">
        <div className="flex items-center space-x-6">
          <OrganizationSwitcher
            organizations={orgs.map((o) => ({
              id: o.id,
              slug: o.name,
              displayName: o.display_name!,
              logoUrl: o.branding?.logo_url,
            }))}
            currentOrgId={currentOrgId}
          />

          {/* <Link
            href={
              currentOrgId ? `/dashboard?org=${currentOrgId}` : "/dashboard"
            }
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href={
              currentOrgId
                ? `/dashboard/history?org=${currentOrgId}`
                : "/dashboard/history"
            }
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            History
          </Link> */}

          <DashboardNav />
        </div>

        <div className="flex flex-row gap-x-4">
          <SettingsLink />
          <UserNav />
        </div>
      </nav>

      <main className="mx-auto grid min-h-[calc(100svh-164px)] max-w-7xl px-2 sm:px-8 lg:py-6">
        {children}
      </main>

      <footer className="mx-auto max-w-7xl px-2 py-6 sm:px-6 lg:px-8">
        <div className="flex justify-between">
          <div className="flex items-center space-x-2">
            <Auth0Logo className="h-6 w-6" />

            <div className="font-mono font-semibold">
              <Link href="/">PDF2JSON</Link>
            </div>

            <div>
              <Button variant="link" asChild>
                <Link href="/">Home</Link>
              </Button>

              <Button variant="link" asChild>
                <Link
                  href="https://github.com/auth0-developer-hub/auth0-b2b-saas-starter"
                  target="_blank"
                >
                  Source
                </Link>
              </Button>
            </div>
          </div>

          <div className="items-center gap-x-2">
            <ModeToggle />
          </div>
        </div>
      </footer>
    </UserProvider>
  )
}

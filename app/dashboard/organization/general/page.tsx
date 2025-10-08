// import { appClient, managementClient } from "@/lib/auth0"
// import { PageHeader } from "@/components/page-header"

// import { DisplayNameForm } from "./display-name-form"

// export default async function GeneralSettings() {
//   const session = await appClient.getSession()
//   const { data: org } = await managementClient.organizations.get({
//     id: session!.user.org_id,
//   })

//   return (
//     <div className="space-y-2">
//       <PageHeader
//         title="General Settings"
//         description="Update your organization's general settings."
//       />

//       <DisplayNameForm
//         organization={{
//           id: org.id,
//           slug: org.name,
//           displayName: org.display_name,
//         }}
//       />
//     </div>
//   )
// }

// Update app/dashboard/organization/general/page.tsx
import { appClient, managementClient } from "@/lib/auth0"
import { PageHeader } from "@/components/page-header"

import { DisplayNameForm } from "./display-name-form"

interface GeneralSettingsProps {
  searchParams?: { org?: string }
}

export default async function GeneralSettings({
  searchParams,
}: GeneralSettingsProps) {
  const session = await appClient.getSession()

  if (!session?.user) {
    throw new Error("User not authenticated")
  }

  // Get organization ID from URL parameter or session
  let orgId = searchParams?.org || session.user.org_id

  // If still no orgId, get user's first organization
  if (!orgId) {
    try {
      const { data: userOrgs } =
        await managementClient.users.getUserOrganizations({
          id: session.user.sub,
        })

      if (userOrgs.length > 0) {
        orgId = userOrgs[0].id
        console.log("Using first organization:", orgId)
      } else {
        throw new Error("No organizations found for user")
      }
    } catch (error) {
      console.error("Error fetching user organizations:", error)
      throw new Error("No organizations found for user")
    }
  }

  try {
    const { data: org } = await managementClient.organizations.get({
      id: orgId,
    })

    return (
      <div className="space-y-2">
        <PageHeader
          title="General Settings"
          description="Update your organization's general settings."
        />

        <DisplayNameForm
          organization={{
            id: org.id,
            slug: org.name,
            displayName: org.display_name,
          }}
        />
      </div>
    )
  } catch (error) {
    console.error("Error fetching organization:", error)
    return (
      <div className="space-y-2">
        <PageHeader
          title="General Settings"
          description="Update your organization's general settings."
        />
        <div className="text-red-600">
          Error loading organization settings. Please try again.
        </div>
      </div>
    )
  }
}

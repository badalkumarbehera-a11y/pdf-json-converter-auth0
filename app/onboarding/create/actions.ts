// "use server"

// import { redirect } from "next/navigation"
// import slugify from "@sindresorhus/slugify"

// import { managementClient, onboardingClient } from "@/lib/auth0"

// export async function createOrganization(formData: FormData) {
//   const session = await onboardingClient.getSession()

//   if (!session) {
//     return redirect("/onboarding/signup")
//   }

//   const organizationName = formData.get("organization_name")

//   if (!organizationName || typeof organizationName !== "string") {
//     return {
//       error: "Organization name is required.",
//     }
//   }

//   let organization

//   try {
//     ;({ data: organization } = await managementClient.organizations.create({
//       name: slugify(organizationName),
//       display_name: organizationName,
//       enabled_connections: [
//         {
//           connection_id: process.env.DEFAULT_CONNECTION_ID,
//         },
//       ],
//     }))

//     await managementClient.organizations.addMembers(
//       {
//         id: organization.id,
//       },
//       {
//         members: [session.user.sub],
//       }
//     )

//     await managementClient.organizations.addMemberRoles(
//       {
//         id: organization.id,
//         user_id: session.user.sub,
//       },
//       {
//         roles: [process.env.AUTH0_ADMIN_ROLE_ID],
//       }
//     )
//   } catch (error) {
//     console.error("failed to create an organization", error)
//     return {
//       error: "Failed to create an organization.",
//     }
//   }

//   // After successful organization creation
//   const authParams = new URLSearchParams({
//     organization: organization.id,
//     returnTo: "/dashboard",
//   })

//   // This will authenticate with appClient
//   redirect(`/api/auth/login?${authParams.toString()}`)
// }

// Update app/onboarding/create/actions.ts
"use server"

import { redirect } from "next/navigation"
import slugify from "@sindresorhus/slugify"

import { managementClient, onboardingClient } from "@/lib/auth0"

export async function createOrganization(formData: FormData) {
  const session = await onboardingClient.getSession()

  if (!session) {
    return redirect("/onboarding/signup")
  }

  const organizationName = formData.get("organization_name")

  if (!organizationName || typeof organizationName !== "string") {
    return {
      error: "Organization name is required.",
    }
  }

  let organization

  try {
    console.log("Creating organization:", organizationName)
    console.log("User ID:", session.user.sub)
    ;({ data: organization } = await managementClient.organizations.create({
      name: slugify(organizationName),
      display_name: organizationName,
      enabled_connections: [
        {
          connection_id: process.env.DEFAULT_CONNECTION_ID,
        },
      ],
    }))

    console.log("Organization created:", organization.id)

    await managementClient.organizations.addMembers(
      {
        id: organization.id,
      },
      {
        members: [session.user.sub],
      }
    )

    console.log("User added to organization")

    await managementClient.organizations.addMemberRoles(
      {
        id: organization.id,
        user_id: session.user.sub,
      },
      {
        roles: [process.env.AUTH0_ADMIN_ROLE_ID],
      }
    )

    console.log("Admin role assigned")
  } catch (error) {
    console.error("failed to create an organization", error)
    return {
      error: "Failed to create an organization.",
    }
  }

  // FIXED: Instead of redirecting with organization params,
  // just redirect to dashboard - the organization will be available
  // in the user's session when they access the dashboard
  redirect("/dashboard")
}

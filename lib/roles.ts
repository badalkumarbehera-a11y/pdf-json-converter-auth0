// import { UserProfile } from "@auth0/nextjs-auth0/client"

// const ROLES_CLAIM_KEY = `${process.env.CUSTOM_CLAIMS_NAMESPACE}/roles`

// export const roles = {
//   member: process.env.AUTH0_MEMBER_ROLE_ID,
//   admin: process.env.AUTH0_ADMIN_ROLE_ID,
// }

// export type Role = keyof typeof roles

// export function getRole(user: UserProfile) {
//   // we only allow a single role to be assigned to a user
//   const role = (user[ROLES_CLAIM_KEY] as string[])[0]

//   // if no role is assigned, set them to the default member role
//   return role || "member"
// }

// Update lib/roles.ts - Even safer version
import { UserProfile } from "@auth0/nextjs-auth0/client"

const ROLES_CLAIM_KEY = `${process.env.CUSTOM_CLAIMS_NAMESPACE}/roles`

export const roles = {
  member: process.env.AUTH0_MEMBER_ROLE_ID,
  admin: process.env.AUTH0_ADMIN_ROLE_ID,
}

export type Role = keyof typeof roles

export function getRole(user: UserProfile) {
  try {
    // Check if the roles claim exists and is an array
    const userRoles = user[ROLES_CLAIM_KEY]

    if (!userRoles || !Array.isArray(userRoles) || userRoles.length === 0) {
      return "member"
    }

    // we only allow a single role to be assigned to a user
    const role = userRoles[0]

    // if no role is assigned, set them to the default member role
    return role || "member"
  } catch (error) {
    console.error("Error getting user role:", error)
    return "member"
  }
}

// // lib/user-sync.ts
// import { UserService } from './models'

// export async function syncUserToMongoDB(auth0User: any) {
//   try {
//     const existingUser = await UserService.findByAuth0Id(auth0User.sub)
    
//     if (!existingUser) {
//       console.log('Creating new user profile for:', auth0User.email)
//       await UserService.createUserProfile({
//         sub: auth0User.sub,
//         email: auth0User.email,
//         name: auth0User.name,
//         picture: auth0User.picture
//       })
//     } else {
//       console.log('User profile already exists for:', auth0User.email)
//       // Optionally update user data if needed
//       await UserService.updateUser(auth0User.sub, {
//         name: auth0User.name,
//         picture: auth0User.picture,
//         email: auth0User.email
//       })
//     }
//   } catch (error) {
//     console.error('Error syncing user to MongoDB:', error)
//     // Don't throw - this shouldn't break the auth flow
//   }
// }
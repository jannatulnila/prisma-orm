import { prisma } from "./lib/prisma";

async function run (){
    // const createUser = await prisma.user.create({
    //     data:{
    //         name: "Kiron",
    //         email:"kiron@nextTick.com"
    //     }
    // })
    // console.log("Created user",createUser);

    /* create posts for user id = 1 */

    // const createPost = await prisma.post.create({
    //     data: {
    //         title: "My first post",
    //         content: "This is my first post content",
    //         authorId: 1,

    //     }
    // })
    // console.log("Created post", createPost);
    /* create profile */
    // const createProfile = await prisma.profile.create({
    //     data: {
    //         bio: "Hello, I am Kiron",
    //         userId: 1
    //     }
    // })
    // console.log("Created profile", createProfile);

    /* retrieve all user */
    // const users = await prisma.user.findMany({
    //     // include: {  // to include use korle user er sob related data dekhabey
    //     //     posts: true,
    //     //     profile: true
    //     // }

    //     select:{           // to select specific fields 
    //         id: true,
    //         name: true,
    //         email: true,
    //         posts: true,
    //         profile: true,
    //     }
    // })
    // console.dir(users, { depth: null });

    /* update user */
    // const updateUser = await prisma.profile.update({
    //     where: {
    //         id : 1,
    //     },
    //     data: {
    //         bio: "Updated bio for Kiro",
    //         dateOfBirth: "2026-01-16T04:34:27.307Z",
    //     },
    //     select:{
    //         id:true,
    //         bio:true,
    //         user:{
    //             select:{
    //                 name:true,
    //                 email:true
    //             }
    //         }
    //     }
    // })
    // console.log("updated user",updateUser);

    /* delete user */
    // const deleteUser = await prisma.user.delete({
    //     where:{
    //         id:2
    //     }
    // })
    // console.log(deleteUser);

    /* get user data by id*/
    // const getUserDataById = await prisma.user.findUnique({
    //     where:{
    //         id:2
    //     },
    //     include :{
    //         posts:true,
    //         profile:true
    //     }
    // })
    // console.log(getUserDataById);

    /* upsert user */
    const upsertUser = await prisma.user.upsert({
        where:{
            email:"nilabhuiya@.com"
        },
        update: {
            name: "Nila Bhuiya"
        },
        create: {
            name: "Nila Bhuiya",
            email: "nilabhuiya@.com"
        }
    })
    console.log(upsertUser);
}

run()
import { WorkspaceClient } from "@/components/WorkspaceClient";
import { getWorkspaceUser, getWorkspaceById } from "@/actions/workspace";

interface WorkspacePageProps {
  searchParams: Promise<{ prompt?: string; id?: string }>;
}

export default async function WorkspacePage({
  searchParams,
}: WorkspacePageProps) {
  const { prompt, id } = await searchParams;

  const user = await getWorkspaceUser();

  let workspace = null;
  if (id) {
    workspace = await getWorkspaceById(id, user.id);
  }

  return (
    <WorkspaceClient
      initialPrompt={prompt ?? null}
      workspace={workspace}
      userCredits={user.credits}
      userId={user.id}
      userPlan={user.plan}
    />
  );
 }
// import React from 'react'

// import { auth } from "@clerk/nextjs/server";
// import { redirect } from "next/navigation";
// import { WorkspaceClient } from "@/components/WorkspaceClient";


// interface WorkspacePageProps {
//   searchParams: Promise<{ prompt?: string; id?: string }>;
// }

// const WorkspacePage =async ({searchParams}: WorkspacePageProps) => {
//     const {userId} = await auth();
//     if(!userId) redirect("/");

//     const { prompt, id } = await searchParams;
        
        
//   return (
//    <WorkspaceClient />
//   )
  
// }

// export default WorkspacePage


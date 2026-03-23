// landing page 
"use client";
import {Button} from "@/components/ui/button";
import { LogoutButton } from "./logout";
import {useTRPC} from "@/trpc/client"
import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query"
const Page = ()=> {
  const trpc = useTRPC();
  const {data} = useQuery(trpc.getWorkflows.queryOptions());
  const queryClient = useQueryClient();
  const create = useMutation(trpc.createWorkflow.mutationOptions({
      onSuccess: ()=>{
        queryClient.invalidateQueries(trpc.getWorkflows.queryOptions());
      },
  }));

  return (
    <div className="min-h-screen flex items-center justify-center flex-col gap-y-6">
       protected server components
       <div>
          {JSON.stringify(data)}
       </div>
       <Button disabled = {create.isPending} onClick={()=> create.mutate()}>

       </Button>
       <LogoutButton />
    </div>
  );
};

export default Page;
  
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import AddItemForm from "@/components/shared/AddItemForm";

export default async function AddItemPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/signin?callbackUrl=/items/add");
  }

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
      <div className="mx-auto max-w-xl bg-white dark:bg-zinc-900/50 p-8 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-800/80 backdrop-blur-md space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
            Add New Plant
          </h1>
          <p className="text-xs text-zinc-500">
            Publish a new botanical specimen to the shop inventory directory.
          </p>
        </div>

        <AddItemForm userId={session.user.id} />
      </div>
    </div>
  );
}

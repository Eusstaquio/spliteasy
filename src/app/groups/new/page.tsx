import { CreateGroupForm } from "@/components/create-group-form";

export default function NewGroupPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">New group</h1>
      <CreateGroupForm />
    </div>
  );
}

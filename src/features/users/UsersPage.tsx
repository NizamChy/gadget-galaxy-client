import { Card } from "@/components/ui/card";
import { LoadError, Spinner } from "@/components/ui/states";
import { useUsers } from "./queries";

export default function UsersPage() {
  const { data, isPending, error, refetch } = useUsers();
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;

  return (
    <>
      <h1 className="page-title mb-5">Users ({data.length})</h1>
      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {data.map(({ _id, email, createdAt }) => (
              <tr key={_id}>
                <td className="px-4 py-3">{email}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  {new Date(createdAt).toLocaleDateString("en-GB", { dateStyle: "medium" })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

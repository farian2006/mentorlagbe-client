import RoleToggleButton from "@/app/components/RoleToggleButton"
import { getUsers } from "@/lib/api/users"

type User = {
  _id?: string | number
  name?: string
  email?: string
  plan?: string
  joinDate?: string
  role?: string
}

const AdminUserManagementPage = async () => {
  const users: User[] = await getUsers()

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold text-white">User Management</h2>
        <p className="mt-1 text-sm text-gray-400">
          Manage platform users and their roles.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#26262c] bg-[#121216]">
        <table className="w-full min-w-[750px] text-sm">
          <thead>
            <tr className="border-b border-[#29292f] bg-[#1a1a20] text-left text-[11px] tracking-wider text-gray-500 uppercase">
              <th className="px-5 py-4 font-medium">User Name</th>
              <th className="px-5 py-4 font-medium">Email Address</th>
              <th className="px-5 py-4 font-medium">Plan</th>
              <th className="px-5 py-4 font-medium">Role</th>

              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-b border-[#25252b] text-gray-300 transition-colors last:border-0 hover:bg-[#1a1a20]"
              >
                <td className="px-5 py-5 font-medium text-gray-200">
                  {user.name || "-"}
                </td>

                <td className="px-5 py-5 text-gray-400">{user.email || "-"}</td>
                <td className="px-5 py-5 text-gray-400">{user.plan?.toLocaleUpperCase() || "-"}</td>

                <td className="px-5 py-5">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                      user.role?.toLowerCase() === "recruiter"
                        ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-400"
                        : "border-gray-500/20 bg-gray-500/10 text-gray-400"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        user.role?.toLowerCase() === "recruiter"
                          ? "bg-indigo-400"
                          : "bg-gray-400"
                      }`}
                    />
                    {user.role || "Seeker"}
                  </span>
                </td>

                <td className="px-5 py-5">
                  <div className="flex items-center justify-end">
                    <RoleToggleButton
                      userId={user._id ?? ""}
                      currentRole={user.role ?? "Seeker"}
                    />
                  </div>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center text-gray-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminUserManagementPage

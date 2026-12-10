import { getPayments, type Payment } from "@/lib/api/payments"

const AdminTransactionManagementPage = async () => {
  const payments: Payment[] = await getPayments()

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold text-white">
          Transaction Management
        </h2>
        <p className="mt-1 text-sm text-gray-400">
          View and manage all platform payment transactions.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#26262c] bg-[#121216]">
        <table className="w-full min-w-[1100px] text-sm">
          <thead>
            <tr className="border-b border-[#29292f] bg-[#1a1a20] text-left text-[11px] tracking-wider text-gray-500 uppercase">
              <th className="px-5 py-4 font-medium">User Name</th>
              <th className="px-5 py-4 font-medium">Email Address</th>
              <th className="px-5 py-4 font-medium">Role</th>
              <th className="px-5 py-4 font-medium">Plan</th>
              <th className="px-5 py-4 font-medium">Amount</th>
              <th className="px-5 py-4 font-medium">Transaction ID</th>
              <th className="px-5 py-4 font-medium">Payment Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr
                key={payment._id}
                className="border-b border-[#25252b] text-gray-300 transition-colors last:border-0 hover:bg-[#1a1a20]"
              >
                <td className="px-5 py-5 font-medium text-gray-200">
                  {payment.userName || "-"}
                </td>

                <td className="px-5 py-5 text-gray-400">
                  {payment.userEmail || "-"}
                </td>

                <td className="px-5 py-5">
                  <span
                    className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
                      payment.role?.toLowerCase() === "teacher"
                        ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-400"
                        : payment.role?.toLowerCase() === "admin"
                          ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                          : "border-gray-500/20 bg-gray-500/10 text-gray-400"
                    }`}
                  >
                    {payment.role || "-"}
                  </span>
                </td>

                <td className="px-5 py-5 text-gray-300">
                  {payment.planName || "-"}
                </td>

                <td className="px-5 py-5 font-medium text-emerald-400">
                  {payment.amount != null
                    ? `$${(payment.amount / 100).toFixed(2)}`
                    : "-"}
                </td>

                <td className="px-5 py-5">
                  <span
                    className="max-w-[180px] truncate font-mono text-xs text-gray-400"
                    title={payment.transactionId}
                  >
                    {payment.transactionId || "-"}
                  </span>
                </td>

                <td className="px-5 py-5 whitespace-nowrap text-gray-400">
                  {payment.paymentDate
                    ? new Date(payment.paymentDate).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "-"}
                </td>
              </tr>
            ))}

            {payments.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-12 text-center text-gray-500"
                >
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminTransactionManagementPage

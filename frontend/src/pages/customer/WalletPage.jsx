import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import api from "../../api/axios";
import { formatPaise } from "../../utils/money";

export default function WalletPage() {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/wallet/")
      .then((res) => setWallet(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="py-12 text-center text-[#5C6B73]">Loading wallet...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="rounded-2xl bg-[#1E4D5C] p-8 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <Wallet className="h-7 w-7 text-[#E6F2F4]" />
          <span className="text-sm font-medium text-[#E6F2F4]">Meal Credits Balance</span>
        </div>
        <p className="mt-3 text-4xl font-bold">{formatPaise(wallet?.balance_paise || 0)}</p>
      </div>

      <h2 className="mt-8 text-lg font-bold text-[#1A252C]">Credit Transaction Ledger</h2>
      <div className="mt-3 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
        {wallet?.transactions?.length === 0 ? (
          <p className="p-6 text-sm text-[#5C6B73]">No transactions yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFB] text-xs uppercase text-[#5C6B73]">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Reason</th>
                <th className="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {wallet?.transactions?.map((tx) => (
                <tr key={tx.id}>
                  <td className="px-4 py-3 text-[#5C6B73]">
                    {new Date(tx.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[#E6F2F4] px-2.5 py-0.5 text-xs font-semibold text-[#1E4D5C]">
                      {tx.tx_type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#1A252C]">{tx.reason}</td>
                  <td className="px-4 py-3 text-right font-semibold text-[#1A252C]">
                    {tx.tx_type === "CREDIT" ? "+" : "-"}
                    {formatPaise(tx.amount_paise)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

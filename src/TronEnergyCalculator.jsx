import React, { useMemo, useState } from "react";

const ORANGE = "rgb(255 109 0)";
const CURRENCY = "USD";

// Static calculation inputs from the brief
const TRX_PRICE = 0.3503;
const AVG_SAVING_PER_TX_TRX = 10.49382;
const AVG_SAVING_PER_TX_USD = 3.67626;
const REFERENCE_DATE = "August 25, 2025";

function clampNonNegativeInt(v) {
  const n = Math.floor(Number(v));
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function round3(n) {
  return Math.round((n + Number.EPSILON) * 1000) / 1000;
}

function formatMoney(n, currency = "USD") {
  if (!Number.isFinite(n)) n = 0;
  return n.toLocaleString(undefined, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatNumber(n, maxDigits = 2) {
  if (!Number.isFinite(n)) return "0";
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDigits,
  });
}

const Card = ({ children, accent = false }) => (
  <div
    className={`rounded-2xl border shadow-sm ${accent ? "bg-orange-50" : "bg-white"}`}
    style={accent ? { borderColor: ORANGE, backgroundColor: "rgba(255,109,0,0.08)" } : { borderColor: "#e5e7eb" }}
  >
    <div className="p-4 sm:p-6">{children}</div>
  </div>
);

const Field = ({ label, value, onChange, hint, placeholder }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-semibold text-gray-900">{label}</label>
    <input
      type="number"
      inputMode="numeric"
      min={0}
      step="1"
      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
    {hint ? <div className="text-xs text-gray-500">{hint}</div> : null}
  </div>
);

const Stat = ({ label, value, sub }) => (
  <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
    <div className="text-xs text-gray-500">{label}</div>
    <div className="text-lg font-semibold text-gray-900">{value}</div>
    {sub ? <div className="text-xs text-gray-500 mt-1">{sub}</div> : null}
  </div>
);

const Table = ({ children }) => (
  <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
    <table className="min-w-full table-fixed divide-y divide-gray-200">{children}</table>
  </div>
);

const TH = ({ children }) => (
  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-50">
    {children}
  </th>
);

const TD = ({ children, right = false }) => (
  <td className={`px-4 py-3 text-sm ${right ? "text-right" : "text-left"}`}>{children}</td>
);

export default function TronEnergySavingsCalculator() {
  const [transactions, setTransactions] = useState("");

  const txCount = useMemo(() => clampNonNegativeInt(transactions), [transactions]);
  const hasInput = transactions !== "";

  const result = useMemo(() => {
    const savingTRX = round2(txCount * AVG_SAVING_PER_TX_TRX);
    const savingUSD = round2(txCount * AVG_SAVING_PER_TX_USD);

    return {
      savingTRX,
      savingUSD,
    };
  }, [txCount]);

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-2 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold" style={{ color: ORANGE }}>
          TRON Energy Saving System by Finassets
        </h1>
        <p className="text-gray-600">Save 50%+ on transaction costs</p>
        <p className="text-gray-600">
          Finassets is a crypto payment gateway built on a predictable total cost of ownership (TCO). All fees are fixed in the
          contract and visible in real time in the client dashboard.
        </p>
        <p className="text-gray-600">
          By pre-purchasing TRON Energy, Finassets covers most network fees for every client transaction. This helps businesses cut
          TRC20 USDT transfer costs by more than 50%.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-lg font-semibold" style={{ color: ORANGE }}>
              TRON Energy Savings in Action
            </h2>
          </div>

          <Table>
            <thead>
              <tr>
                <TH>Metric</TH>
                <TH>Value</TH>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <TD>TRX Price</TD>
                <TD right>{formatMoney(TRX_PRICE, CURRENCY)}</TD>
              </tr>
              <tr>
                <TD>Average Saving per Transaction</TD>
                <TD right>
                  {formatNumber(AVG_SAVING_PER_TX_TRX, 2)} TRX — {formatMoney(AVG_SAVING_PER_TX_USD, CURRENCY)}
                </TD>
              </tr>
            </tbody>
          </Table>

          <div className="text-xs text-gray-500">
            Note: Calculations are based on the average TRON energy cost (5.1 TRX per 65,000 Energy) as of {REFERENCE_DATE}. Actual
            savings may vary depending on daily market rates.
          </div>
        </div>
      </Card>

      <div className="mt-6">
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <Field
              label="Number of transactions"
              value={transactions}
              onChange={setTransactions}
              hint="Enter the number of TRC20 USDT transfers"
              placeholder="e.g. 1000"
            />

            <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
              <div className="text-xs text-gray-500">Average saving per transaction</div>
              <div className="text-base font-semibold text-gray-900">
                {formatNumber(AVG_SAVING_PER_TX_TRX, 2)} TRX — {formatMoney(AVG_SAVING_PER_TX_USD, CURRENCY)}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <Card accent>
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold" style={{ color: ORANGE }}>
              Estimated client savings
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Stat label="Number of transactions" value={hasInput ? formatNumber(txCount, 0) : "-"} />
              <Stat label="Saving (TRX)" value={hasInput ? formatNumber(result.savingTRX, 2) : "-"} />
              <Stat label="Saving (USD)" value={hasInput ? formatMoney(result.savingUSD, CURRENCY) : "-"} />
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <div className="text-sm text-gray-700">
            Conclusion: With our Energy Fee model, clients save 50%+ on every TRC20 USDT transfer — up to {formatMoney(3676.26, CURRENCY)}+
            {' '}per 1,000 transactions.
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-gray-700">
              Want to use the TRON Energy Saving System for your business?
            </div>
            <a
              href="https://www.finassets.io/en/contact/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-white shadow-sm"
              style={{ backgroundColor: ORANGE }}
            >
              Contact us
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}

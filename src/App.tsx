import { useMemo, useState, type FormEvent, type ReactNode, } from "react";

type ClaimAge = 62 | 67 | 70;

type IncomeRow = {
  age: ClaimAge;
  factor: number;
  monthly: number;
  yearly: number;
  incomeBefore67: number;
};

type BreakEvenRow = {
  earlyAge: ClaimAge;
  lateAge: ClaimAge;
  earlyHeadStart: number;
  laterMonthlyAdvantage: number;
  breakEvenYear: number;
  breakEvenMonth: number;
  equalCumulativeTotal: number;
  earlyMonthly: number;
  lateMonthly: number;
};

const AGES: ClaimAge[] = [62, 67, 70];

const FACTORS: Record<ClaimAge, number> = {
  62: 0.70,
  67: 1.00,
  70: 1.24,
};

const COMPARISONS: Array<[ClaimAge, ClaimAge]> = [
  [62, 67],
  [62, 70],
  [67, 70],
];

function money(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function calculateResults(fraBenefit: number) {
  const benefits: Record<ClaimAge, number> = {
    62: fraBenefit * FACTORS[62],
    67: fraBenefit * FACTORS[67],
    70: fraBenefit * FACTORS[70],
  };

  const incomeRows: IncomeRow[] = AGES.map((age) => {
    const monthly = benefits[age];
    const yearly = monthly * 12;

    const yearsBefore67 = Math.max(0, 67 - age);

    const incomeBefore67 = yearly * yearsBefore67;

    return {
      age,
      factor: FACTORS[age],
      monthly,
      yearly,
      incomeBefore67,
    };
  });

  const breakEvenRows: BreakEvenRow[] = COMPARISONS.map(
    ([earlyAge, lateAge]) => {
      const earlyMonthly = benefits[earlyAge];
      const lateMonthly = benefits[lateAge];

      const monthsBetweenClaims =
        (lateAge - earlyAge) * 12;

      const earlyHeadStart =
        earlyMonthly * monthsBetweenClaims;

      const laterMonthlyAdvantage =
        lateMonthly - earlyMonthly;

      const monthsAfterLaterStart =
        earlyHeadStart / laterMonthlyAdvantage;

      const breakEvenTotalMonths =
        lateAge * 12 + monthsAfterLaterStart;

      let breakEvenYear =
        Math.floor(breakEvenTotalMonths / 12);

      let breakEvenMonth =
        Math.round(breakEvenTotalMonths % 12);

      if (breakEvenMonth === 12) {
        breakEvenYear += 1;
        breakEvenMonth = 0;
      }

      const earlyMonthsReceiving =
        breakEvenTotalMonths -
        earlyAge * 12;

      const equalCumulativeTotal =
        earlyMonthly * earlyMonthsReceiving;

      return {
        earlyAge,
        lateAge,
        earlyHeadStart,
        laterMonthlyAdvantage,
        breakEvenYear,
        breakEvenMonth,
        equalCumulativeTotal,
        earlyMonthly,
        lateMonthly,
      };
    }
  );

  return {
    incomeRows,
    breakEvenRows,
  };
}

function ResultsText({
  rows,
}: {
  rows: BreakEvenRow[];
}) {
  return (
    <div className="results-box">
      {rows.map((row) => (
        <section
          className="result-section"
          key={`${row.earlyAge}-${row.lateAge}`}
        >
          <h3>
            AGE {row.earlyAge} vs AGE {row.lateAge}
          </h3>

          <p>
            <strong>Break-even age:</strong>{" "}
            about {row.breakEvenYear} years{" "}
            {row.breakEvenMonth} months
          </p>

          <p>
            <strong>
              Claim at {row.earlyAge}:
            </strong>{" "}
            {money(row.earlyMonthly)} per month,{" "}
            {money(row.earlyMonthly * 12)} per year
          </p>

          <p>
            <strong>
              Claim at {row.lateAge}:
            </strong>{" "}
            {money(row.lateMonthly)} per month,{" "}
            {money(row.lateMonthly * 12)} per year
          </p>

          <p>
            After break-even, the age-{row.lateAge}{" "}
            claimant receives{" "}
            <strong>
              {money(row.laterMonthlyAdvantage)}
            </strong>{" "}
            more per month, or{" "}
            <strong>
              {money(
                row.laterMonthlyAdvantage * 12
              )}
            </strong>{" "}
            more per year.
          </p>
        </section>
      ))}
    </div>
  );
}

export default function App() {
  const [input, setInput] =
    useState("2000");

  const [fraBenefit, setFraBenefit] =
    useState<number | null>(2000);

  const [status, setStatus] = useState(
    "Enter your monthly benefit at full retirement age (67)."
  );

  const [error, setError] =
    useState("");

  const results = useMemo(
    () =>
      fraBenefit !== null
        ? calculateResults(fraBenefit)
        : null,
    [fraBenefit]
  );

  function calculate(event?: FormEvent) {
    event?.preventDefault();

    const value = Number(
      input
        .replace(/[$,]/g, "")
        .trim()
    );

    if (
      !Number.isFinite(value) ||
      value <= 0
    ) {
      setError(
        "Please enter a positive monthly FRA benefit. Example: 2000 or 2450.50"
      );

      return;
    }

    setError("");

    setFraBenefit(value);

    setStatus(
      "Calculated with FRA 67 assumptions: age 62 = 70%, age 67 = 100%, age 70 = 124%."
    );
  }

  function clear() {
    setInput("");

    setFraBenefit(null);

    setError("");

    setStatus(
      "Enter your monthly benefit at full retirement age (67)."
    );
  }

  return (
    <main className="page">
      <div className="app-card">

        <header>
          <h1>
            Social Security Claiming Calculator
          </h1>
	  <p className="subtitle">
            Developed by: Long Nguyen
          </p>
          <p className="subtitle">
            Assumes full retirement age is 67.
            Ignores taxes, COLAs, investment
            returns, earnings test, and
            spousal/survivor benefits.
          </p>
        </header>

        <form
          className="input-panel"
          onSubmit={calculate}
        >
          <label htmlFor="fra-benefit">
            Monthly benefit at FRA (age 67): $
          </label>

          <input
            id="fra-benefit"
            inputMode="decimal"
            value={input}
            onChange={(event) =>
              setInput(event.target.value)
            }
            placeholder="2000"
            aria-invalid={Boolean(error)}
          />

          <button
            type="submit"
            className="primary"
          >
            Calculate
          </button>

          <button
            type="button"
            className="secondary"
            onClick={clear}
          >
            Clear
          </button>
        </form>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <SectionTitle>
          Monthly and Yearly Income
        </SectionTitle>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Claim Age</th>
                <th>Benefit Factor</th>
                <th>Monthly Income</th>
                <th>Yearly Income</th>
                <th>Income Before Age 67</th>
                <th>Cumulative at Age 67</th>
              </tr>
            </thead>

            <tbody>
              {results?.incomeRows.map(
                (row) => (
                  <tr key={row.age}>
                    <td>{row.age}</td>

                    <td>
                      {(row.factor * 100)
                        .toFixed(0)}
                      %
                    </td>

                    <td>
                      {money(row.monthly)}
                    </td>

                    <td>
                      {money(row.yearly)}
                    </td>

                    <td>
                      {money(
                        row.incomeBefore67
                      )}
                    </td>

                    <td>
                      {money(
                        row.incomeBefore67
                      )}
                    </td>
                  </tr>
                )
              )}

              {!results && (
                <tr>
                  <td
                    colSpan={6}
                    className="empty"
                  >
                    Enter a benefit amount and
                    select Calculate.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <SectionTitle>
          Break-Even Ages Between Retiree Groups
        </SectionTitle>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Comparison</th>
                <th>
                  Earlier Claimant Head Start
                </th>
                <th>
                  Later Claimant Monthly Advantage
                </th>
                <th>Break-Even Age</th>
                <th>
                  Equal Cumulative Amount
                </th>
              </tr>
            </thead>

            <tbody>
              {results?.breakEvenRows.map(
                (row) => (
                  <tr
                    key={`${row.earlyAge}-${row.lateAge}`}
                  >
                    <td>
                      Age {row.earlyAge} vs{" "}
                      {row.lateAge}
                    </td>

                    <td>
                      {money(
                        row.earlyHeadStart
                      )}
                    </td>

                    <td>
                      {money(
                        row.laterMonthlyAdvantage
                      )}
                    </td>

                    <td>
                      {row.breakEvenYear} years,{" "}
                      {row.breakEvenMonth} months
                    </td>

                    <td>
                      {money(
                        row.equalCumulativeTotal
                      )}
                    </td>
                  </tr>
                )
              )}

              {!results && (
                <tr>
                  <td
                    colSpan={5}
                    className="empty"
                  >
                    No break-even calculation yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <SectionTitle>
          Income After Break-Even
        </SectionTitle>

        {results ? (
          <ResultsText
            rows={results.breakEvenRows}
          />
        ) : (
          <div className="results-box empty">
            Results will appear here after
            calculation.
          </div>
        )}

        <footer>
          {status}
        </footer>

      </div>
    </main>
  );
}

function SectionTitle({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <h2 className="section-title">
      {children}
    </h2>
  );
}

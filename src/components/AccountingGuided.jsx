import { useMemo, useState } from 'react';
import { CF_CLASS_LABEL, CF_CLASS_MEANING, CF_CLASSES, DEALER, EFFECT_WHY, TP_LABEL, TYPE_TEST, money } from '../data/accounting/mock-exams.js';
import { EntryTable, Explain, EffectChips, DealerBox, TrialBalanceTable } from './MockExplain.jsx';
import { CHART_OF_ACCOUNTS, CHART_TO_MOCK, normalSide } from '../data/accounting/chart-of-accounts.js';
import { ENTRY_CLASSES, RECOGNITION } from '../data/accounting/adjusting-concepts.js';
import MockReference from './MockReference.jsx';

// The guided mock exam: the same three questions, taken one small step at a time. Each step shows the question
// text, says what is going on in plain words, lets you try it on paper, then reveals the answer and the working.

const num = (n) => Math.round(n).toLocaleString('en-US');

function LayerTable({ rows, layers, left }) {
  const kept = Object.fromEntries(layers.map((l) => [l.label, l.units]));
  return (
    <div className="mock-scroll">
      <table className="mock-data-table">
        <thead>
          <tr>
            <th scope="col">Layer</th>
            <th scope="col">Units</th>
            <th scope="col">Cost per unit</th>
            <th scope="col">Left at year end ({left})</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className={kept[r.label] ? 'kept' : ''}>
              <th scope="row">{r.label}</th>
              <td>{num(r.units)}</td>
              <td>{money(r.cost)}</td>
              <td>{kept[r.label] ? `${num(kept[r.label])} × ${money(r.cost)} = ${money(kept[r.label] * r.cost)}` : '0'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


// The recognition ideas as a small flow: the time period assumption leads to both principles, which together give recognition.
function RecognitionDiagram() {
  const box = (b, cls) => (
    <div className={`mock-flow-box nm-inset ${cls}`}>
      <b>{b.title}</b>
      <span>{b.text}</span>
    </div>
  );
  return (
    <figure className="mock-flow" aria-label="The time period assumption leads to the revenue recognition principle and the expense recognition principle, and together they give revenue and expense recognition under IFRS.">
      {box(RECOGNITION.top, 'fl-top')}
      <span className="mock-flow-arrow flow-down" aria-hidden="true">↓</span>
      <div className="mock-flow-mid">
        {box(RECOGNITION.left, 'fl-left')}
        <span className="mock-flow-arrow flow-between" aria-hidden="true">← matched to</span>
        {box(RECOGNITION.right, 'fl-right')}
      </div>
      <span className="mock-flow-arrow flow-down" aria-hidden="true">↓</span>
      {box(RECOGNITION.bottom, 'fl-bottom')}
    </figure>
  );
}

function referenceSteps(steps) {
  steps.push({
    key: 'dealer',
    group: 'Reference',
    title: 'DEALER: which side makes an account grow',
    body: () => (
      <>
        <p>Every journal entry needs a debit and a credit, and the hardest part is knowing which is which. Use the memory trick <b>DEALER</b>. Split it as <b>DEA</b> and <b>LER</b>.</p>
        <div className="mock-scroll">
          <table className="mock-data-table mock-dealer-table">
            <thead>
              <tr><th scope="col">DEA: grows with a DEBIT (left side)</th><th scope="col">LER: grows with a CREDIT (right side)</th></tr>
            </thead>
            <tbody>
              {DEALER.debit.map(([letter, name], n) => (
                <tr key={letter + name}>
                  <td><b>{letter}</b> · {name}</td>
                  <td><b>{DEALER.credit[n][0]}</b> · {DEALER.credit[n][1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Explain>
          <p><strong>To make an account shrink, use the opposite side.</strong> Cash is an asset, so a debit raises it and a credit lowers it. A payable is a liability, so a credit raises it and a debit lowers it.</p>
          <p><strong>Debit and credit are just left and right.</strong> They do not mean good or bad.</p>
          <p><strong>Use it on adjusting entries.</strong> Every adjusting entry has one income statement account (an E or an R) and one balance sheet account (an A or an L). That is why there are only four patterns:</p>
          <ul className="mock-working">
            {TYPE_TEST.slice(0, 4).map((t) => (
              <li key={t.type}><b>{t.type}.</b> {t.dealer}</li>
            ))}
          </ul>
          <p><strong>Two special cases.</strong> <b>Accumulated depreciation</b> is a contra-asset, so it behaves like the opposite of an asset: a credit makes it bigger. <b>Dividends</b> is a D, so a debit raises it, and it is closed to Retained earnings at year end.</p>
        </Explain>
      </>
    ),
  });

  steps.push({
    key: 'chart',
    group: 'Reference',
    title: 'The chart of accounts: what every account is',
    body: () => (
      <>
        <p>Before you pick an account in a journal entry, ask <b>which group it belongs to</b>: asset, liability, equity, revenue or expense. The group tells you which side makes it grow (DEALER). Keep this chart open while you work through the entries.</p>
        <div className="mock-chart" role="list">
          {CHART_OF_ACCOUNTS.map((g) => (
            <section key={g.group} className="mock-chart-col nm-inset" role="listitem" aria-label={g.group}>
              <h3>{g.group}</h3>
              <p className="meta">Grows with a <b>{g.side.toLowerCase()}</b> ({g.letters})</p>
              <ul>
                {g.accounts.map((a) => {
                  const side = normalSide(g, a);
                  return (
                    <li key={a.name}>
                      <span>{a.name}</span>
                      <b className={`side-${side.toLowerCase()}`}>{side === 'Temporary' ? 'Temp' : side === 'Debit' ? 'Dr' : 'Cr'}</b>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <p className="meta"><b>Dr</b> = the side that makes that account grow is the debit. <b>Cr</b> = the credit. Contra accounts (Allowance for Doubtful Accounts, Accumulated Depreciation, Treasury Shares, Sales Discounts, Sales Returns and Allowances) work against the group they sit in, so they grow on the opposite side. Dividends sits in equity but is a D in DEA, so it grows with a debit. Income Summary is a temporary account used only when closing the books.</p>
        <Explain>
          <p><strong>Perpetual or periodic?</strong> This chart is for a company that tracks inventory sale by sale (perpetual), so it has Inventory and Cost of Goods Sold. A company using a periodic system, like the one in the inventory question, would use these temporary accounts instead: Purchases, Freight-In, Purchase Returns and Allowances, and Purchase Discounts.</p>
          <p><strong>Names in the exam can differ.</strong> The exam gives you its own account list, so use it. These are the chart names and the matching exam names:</p>
          <div className="mock-scroll">
            <table className="mock-data-table">
              <thead>
                <tr><th scope="col">Chart of accounts</th><th scope="col">Name in the mock exam</th></tr>
              </thead>
              <tbody>
                {CHART_TO_MOCK.map(([a, b]) => (
                  <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Explain>
      </>
    ),
  });

}

function adjustingSteps(steps, q, exam) {
  const firstOf = (type) => q.items.find((x) => x.type === type);
  const nums = (type) => q.items.filter((x) => x.type === type).map((x) => x.n).join(', ') || 'none';
  steps.push({
    key: 'recognition',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Why books are adjusted: the time period assumption and recognition',
    body: () => (
      <>
        <p>Adjusting entries are not busywork. They put three accounting ideas into practice. Read the flow from the top down:</p>
        <RecognitionDiagram />
        <Explain>
          <p><strong>In one sentence:</strong> cut time into periods, then put each revenue in the period it was <i>earned</i> and each expense in the period it was <i>used</i>, whatever the date the cash moved.</p>
          <p><strong>How this shows up in the exam items:</strong></p>
          <ul className="mock-working">
            {firstOf('No adjusting entry required') && (
              <li><b>Item {firstOf('No adjusting entry required').n}:</b> a signed agreement is a promise. The service has not been delivered, so the revenue is not recognized and there is no entry.</li>
            )}
            {firstOf('Converting liabilities to revenue') && (
              <li><b>Item {firstOf('Converting liabilities to revenue').n}:</b> the cash arrived earlier, but revenue is recognized only as each month of service is delivered.</li>
            )}
            {firstOf('Accruing uncollected revenue') && (
              <li><b>Item {firstOf('Accruing uncollected revenue').n}:</b> the revenue was earned this month even though the cash has not arrived, so it is recorded now.</li>
            )}
            {firstOf('Accruing unpaid expenses') && (
              <li><b>Item {firstOf('Accruing unpaid expenses').n}:</b> the effort or cost belongs to December even though it will be paid later, so the expense is recorded now.</li>
            )}
          </ul>
        </Explain>
      </>
    ),
  });
  steps.push({
    key: 'classes',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Deferrals and accruals: the two classes of adjusting entry',
    body: () => (
      <>
        <p>Adjusting entries fall into two classes, and each class has two subtypes, so there are four in total. The exam gives them different names, so the table puts them side by side.</p>
        <div className="mock-rule nm-inset">
          <p><strong>Deferral:</strong> the cash moved first and the revenue or expense is recognized later.</p>
          <p><strong>Accrual:</strong> the revenue or expense is recognized first and the cash moves later.</p>
        </div>
        <div className="mock-scroll">
          <table className="mock-data-table mock-classes-table">
            <thead>
              <tr>
                <th scope="col">Class</th>
                <th scope="col">Subtype</th>
                <th scope="col">Exam wording (Part B)</th>
                <th scope="col">What happened</th>
                <th scope="col">The entry</th>
                <th scope="col">Items in {exam.label}</th>
              </tr>
            </thead>
            <tbody>
              {ENTRY_CLASSES.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.cls}</th>
                  <td><b>{r.name}</b><br /><span className="meta">{r.examples}</span></td>
                  <td>{r.mock}</td>
                  <td>{r.plain}</td>
                  <td>{r.entry}</td>
                  <td>{nums(r.mock)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Explain>
          <p><strong>Every adjusting entry has one income statement account and one balance sheet account.</strong> In DEALER terms, one E or R (an expense or revenue) and one A or L (an asset or liability).</p>
          <p><strong>The fifth answer.</strong> “No adjusting entry required” is for an event that has not changed anything yet, such as a signed agreement with no service delivered and no cash moved.</p>
        </Explain>
      </>
    ),
  });

  steps.push({
    key: 'q-types',
    group: `Question ${q.n} · ${q.title}`,
    title: 'The five types of adjusting entry, and how to tell them apart',
    body: () => (
      <>
        <p>At the end of every month the books are adjusted so that revenue and expenses land in the right month. Every adjusting entry affects <b>one income statement account and one balance sheet account</b>. Almost every item in this question fits one of these types.</p>
        <div className="mock-scroll">
          <table className="mock-data-table mock-type-table">
            <thead>
              <tr><th scope="col">Type</th><th scope="col">How to spot it</th><th scope="col">The entry</th><th scope="col">DEALER</th></tr>
            </thead>
            <tbody>
              {TYPE_TEST.map((t) => (
                <tr key={t.type}><th scope="row">{t.type}</th><td>{t.test}</td><td>{t.shape}</td><td>{t.dealer}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Explain>
          <p><strong>Read the date line first.</strong> The question says every adjustment through November 30 is already posted, so earlier months are done.</p>
          <p>For every item, work out <b>only December’s share</b>.</p>
        </Explain>
      </>
    ),
  });

  for (const it of q.items) {
    steps.push({
      key: `q-${it.n}`,
      group: `Question ${q.n} · ${q.title}`,
      title: `Item ${it.n}: entry, type and effects`,
      quote: it.text,
      idea: it.idea,
      reveal: () => (
        <>
          <p><strong>Type: {it.type}.</strong> {it.typeWhy}</p>
          <EntryTable entries={it.entries} />
          <DealerBox lines={it.dealer} />
          <Explain working={it.working} />
          <div className="mock-effects-block">
            <strong>Financial statement effects</strong>
            <EffectChips effects={it.effects} />
            <p className="meta">{EFFECT_WHY[it.type]}</p>
          </div>
          <p className="mock-mistake"><strong>Common slip. </strong>{it.mistake}</p>
        </>
      ),
    });
  }

  steps.push({
    key: 'q-summary',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Parts B and C at a glance',
    body: () => (
      <>
        <p>Once you know the type, Parts B and C are quick, because <b>the type decides the effects</b>. Here are all nine items in one table.</p>
        <div className="mock-scroll">
          <table className="mock-data-table">
            <thead>
              <tr><th scope="col">Item</th><th scope="col">Type</th><th scope="col">Rev</th><th scope="col">Exp</th><th scope="col">NI</th><th scope="col">Assets</th><th scope="col">Liab</th><th scope="col">Equity</th></tr>
            </thead>
            <tbody>
              {q.items.map((it) => (
                <tr key={it.n}>
                  <th scope="row">{it.n}</th>
                  <td>{it.type}</td>
                  <td>{it.effects.rev}</td><td>{it.effects.exp}</td><td>{it.effects.ni}</td><td>{it.effects.assets}</td><td>{it.effects.liab}</td><td>{it.effects.eq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="meta">Quick rules: revenue up means net income up and equity up. An expense up means net income down and equity down. Net income and owners’ equity always move together, because profit flows into equity.</p>
      </>
    ),
  });

  steps.push({
    key: 'q-d',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Part D: interest expense for the year',
    quote: `Determine the total interest expense for the year ended December 31, 2026, on the ${money(q.partD.amountDue)} bank loan obtained on ${q.partD.startText.replace(/, 20\d\d$/, '')}. Refer to item ${q.partD.itemN}.`,
    idea: `Item ${q.partD.itemN} only asked for December. This part asks for the whole year, so you count every month the loan has been open.`,
    reveal: () => (
      <>
        <p><strong>Answer: {money(q.partD.answer)}.</strong></p>
        <Explain working={q.partD.working} mistake={q.partD.mistake} />
      </>
    ),
  });
  steps.push({
    key: 'q-e',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Part E: buildings book value',
    quote: `Determine the book value of the buildings to be reported in the December 31, 2026 balance sheet after recording the December depreciation adjustment. Refer to item ${q.partE.itemN}.`,
    idea: 'Book value is what is left of the cost after subtracting everything depreciated so far. The word “after” tells you December’s depreciation is included.',
    reveal: () => (
      <>
        <p><strong>Answer: {money(q.partE.answer)}.</strong></p>
        <Explain working={q.partE.working} mistake={q.partE.mistake} />
      </>
    ),
  });

}

function inventorySteps(steps, q) {
  steps.push({
    key: 'q-intro',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Periodic inventory and the three cost flow methods',
    body: () => (
      <>
        {q.intro.map((p, i) => (<p key={i} className="mock-quote">{p}</p>))}
        <Explain>
          <p><strong>Periodic system.</strong> The company does not track inventory sale by sale. At year end it counts what is left (ending inventory), then works out cost of goods sold with one formula:</p>
          <p className="mock-formula">Cost of goods sold = Goods available for sale − Ending inventory</p>
          <p><strong>The three methods only differ in what price they put on the units left.</strong> Goods available for sale is the same in all three, so a higher ending inventory always means a lower cost of goods sold, and the reverse.</p>
          <ul className="mock-working">
            <li><b>Weighted average:</b> every unit gets the same average cost.</li>
            <li><b>FIFO (first in, first out):</b> the oldest goods are sold first, so the newest goods are left.</li>
            <li><b>LIFO (last in, first out):</b> the newest goods are sold first, so the oldest goods are left.</li>
          </ul>
          <p><strong>Trick to check yourself.</strong> When prices are {q.priceTrend}, {q.priceTrend === 'rising' ? 'FIFO leaves the most expensive goods in inventory, so FIFO has the higher ending inventory and the higher gross profit. LIFO has the lower profit.' : 'LIFO leaves the most expensive goods in inventory, so LIFO has the higher ending inventory. FIFO sells the expensive goods first, so FIFO has the higher cost of goods sold and the lower gross profit. LIFO has the higher gross profit.'}</p>
        </Explain>
      </>
    ),
  });
  steps.push({
    key: 'q-available',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Goods available for sale and units sold',
    quote: `Goods available for sale: ${num(q.available.units)} units, ${money(q.available.total)}. Inventory, December 31: ${num(q.endUnits)} units.`,
    idea: 'Everything the company could have sold: what it started with plus everything it bought. The table in the question already adds this up. You still need the units sold.',
    reveal: () => <Explain working={[...q.text.available, ...q.text.sold]} />,
  });
  steps.push({
    key: 'q-wa',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Weighted-average method',
    quote: 'Determine cost of goods sold for the year and ending inventory at December 31 under the weighted-average method.',
    idea: 'Mix all the costs together into one average price, then use it for both the units left and the units sold.',
    reveal: () => (
      <>
        <p><strong>Per unit cost {money(q.answers.perUnit)}. Cost of goods sold {money(q.answers.waCogs)}. Ending inventory {money(q.answers.waEnd)}.</strong></p>
        <Explain working={q.text.wa} mistake="Averaging the five unit prices. The units bought at each price are different, so you must divide total cost by total units." />
      </>
    ),
  });
  steps.push({
    key: 'q-lifo',
    group: `Question ${q.n} · ${q.title}`,
    title: 'LIFO',
    quote: 'Determine cost of goods sold for the year and ending inventory at December 31 under the LIFO method.',
    idea: 'LIFO sells the newest goods first. Whatever is left at the end is the oldest goods, so build ending inventory from the top of the table down.',
    reveal: () => (
      <>
        <p><strong>Ending inventory {money(q.answers.lifoEnd)}. Cost of goods sold {money(q.answers.lifoCogs)}.</strong></p>
        <LayerTable rows={q.rows} layers={q.lifoLayers} left="oldest first" />
        <Explain working={q.text.lifo} mistake="Using the newest layers for ending inventory. That is FIFO. For LIFO the goods left are the oldest." />
      </>
    ),
  });
  steps.push({
    key: 'q-fifo',
    group: `Question ${q.n} · ${q.title}`,
    title: 'FIFO',
    quote: 'Determine cost of goods sold for the year and ending inventory at December 31 under the FIFO method.',
    idea: 'FIFO sells the oldest goods first. Whatever is left at the end is the newest goods, so build ending inventory from the bottom of the table up.',
    reveal: () => (
      <>
        <p><strong>Ending inventory {money(q.answers.fifoEnd)}. Cost of goods sold {money(q.answers.fifoCogs)}.</strong></p>
        <LayerTable rows={q.rows} layers={q.fifoLayers} left="newest first" />
        <Explain working={q.text.fifo} mistake="Taking the first purchase layers for the units left. The units sold are the oldest, so the units left are the newest." />
      </>
    ),
  });
  steps.push({
    key: 'q-gp',
    group: `Question ${q.n} · ${q.title}`,
    title: 'The gross profit difference',
    quote: `Assume that sales revenue is identical under the three inventory cost flow assumptions. By how much is gross profit under ${q.higher} higher than gross profit under ${q.lower}?`,
    idea: 'Gross profit is sales minus cost of goods sold. If sales are the same, any difference in profit comes only from cost of goods sold.',
    reveal: () => (
      <>
        <p><strong>Answer: {money(q.answers.gpDiff)}.</strong></p>
        <Explain working={q.text.gp} mistake="Comparing cost of goods sold in the wrong direction. Lower cost of goods sold means higher gross profit." />
        <p className="meta">Check: the gap in ending inventory is also {money(q.answers.gpDiff)}. Goods available is the same, so the two gaps must match.</p>
      </>
    ),
  });

}

function equitySteps(steps, q) {
  steps.push({
    key: 'q-intro',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Par value, issue price and paid-in capital',
    body: () => (
      <>
        {q.intro.map((p, i) => (<p key={i} className="mock-quote">{p}</p>))}
        <Explain>
          <p><strong>One rule drives the first four entries.</strong> When a company issues stock, the stock account is credited for <b>par value × number of shares</b>. If the company receives more than par, the extra goes to <b>additional paid-in capital</b> (APIC). Each class of stock has its own APIC account.</p>
          <p className="mock-formula">Debit what you received. Credit stock at par. Credit APIC for the rest.</p>
          <ul className="mock-working">
            <li><b>Cash:</b> debit Cash for the cash received.</li>
            <li><b>Services or land instead of cash:</b> debit the expense or the land, at the agreed value of what you got or gave.</li>
            <li><b>Organizing the company is a cost, not an asset:</b> debit Organization costs expense.</li>
            <li><b>Credits in one entry:</b> list them alphabetically, as the instructions ask. APIC comes before Common stock.</li>
            <li><b>DEALER still applies.</b> Cash, Land and Dividends grow with a debit. Common stock, preferred stock, APIC and Retained earnings are equity (the E in LER), so they grow with a credit.</li>
          </ul>
        </Explain>
      </>
    ),
  });
  q.transactions.forEach((t, i) => {
    steps.push({
      key: `q-${i}`,
      group: `Question ${q.n} · ${q.title}`,
      title: `${t.closeLabel || t.date}`,
      quote: t.text,
      idea: t.idea,
      reveal: () => (
        <>
          <EntryTable entries={t.entries} date={t.closeLabel ? undefined : t.date} />
          <DealerBox lines={t.dealer} />
          <Explain working={t.working} mistake={t.mistake} />
        </>
      ),
    });
  });
  steps.push({
    key: 'q-shares',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Part B: the share disclosures',
    quote: 'Include the share disclosures for each class of stock: par value, shares authorized, and shares issued and outstanding.',
    idea: 'Authorized shares come straight from the first paragraph (the charter). Issued shares are the total of every issue of that class during the year.',
    reveal: () => <Explain working={q.steps.shares} />,
  });
  steps.push({
    key: 'q-equity',
    group: `Question ${q.n} · ${q.title}`,
    title: 'Part B: stockholders’ equity at December 31, 2027',
    quote: 'Prepare the stockholders’ equity section of the balance sheet at December 31, 2027.',
    idea: 'Paid-in capital is everything shareholders put in. Retained earnings is the profit kept in the company. Add them for total stockholders’ equity.',
    reveal: () => (
      <>
        <div className="mock-scroll">
          <table className="mock-data-table mock-equity-table">
            <tbody>
              <tr><th scope="row">{q.prefLabel}</th><td>{money(q.equity.prefStock)}</td></tr>
              <tr><th scope="row">Common stock</th><td>{money(q.equity.commonStock)}</td></tr>
              <tr><th scope="row">Additional paid-in capital - common stock</th><td>{money(q.equity.apicCommon)}</td></tr>
              {q.hasPrefPremium && <tr><th scope="row">Additional paid-in capital - preferred stock</th><td>{money(q.equity.apicPref)}</td></tr>}
              <tr className="total"><th scope="row">Total paid-in capital</th><td>{money(q.equity.totalPaidIn)}</td></tr>
              <tr><th scope="row">Retained earnings</th><td>{money(q.equity.retained)}</td></tr>
              <tr className="total"><th scope="row">Total stockholders’ equity</th><td>{money(q.equity.total)}</td></tr>
            </tbody>
          </table>
        </div>
        <Explain working={q.steps.equity} mistake="Reporting net income as retained earnings. Retained earnings is net income minus the dividends paid." />
      </>
    ),
  });


}

function cashflowSteps(steps, q) {
  const g = `Question ${q.n} · ${q.title}`;
  steps.push({
    key: 'q-intro',
    group: g,
    title: 'The statement of cash flows and the indirect method',
    body: () => (
      <>
        {q.intro.map((p, i) => (<p key={i} className="mock-quote">{p}</p>))}
        {q.facts.map((g) => (
          <div key={g.title}>
            <strong>{g.title}</strong>
            <ul className="mock-working">
              {g.lines.map((l, i) => (<li key={i}>{l}</li>))}
            </ul>
          </div>
        ))}
        <Explain>
          <p><strong>What the statement shows.</strong> Where the cash came from and where it went, in three sections. Their total is the change in cash for the year.</p>
          <p className="mock-formula">Change in cash = Operating + Investing + Financing</p>
          <ul className="mock-working">
            {CF_CLASSES.map((c) => (<li key={c}><b>{CF_CLASS_LABEL[c].split(' (')[0]}.</b> {CF_CLASS_MEANING[c]}</li>))}
          </ul>
          <p><strong>The indirect method.</strong> Net income is worked out with accrual accounting, so it is not cash. To get from net income to operating cash, <b>start with net income and undo the differences</b>: add back expenses that used no cash, then adjust for changes in current items.</p>
        </Explain>
      </>
    ),
  });
  steps.push({
    key: 'q-a',
    group: g,
    title: 'Part A: classifying cash flows',
    body: () => (
      <>
        <p className="mock-quote">For each item, choose Operating, Investing, Financing, or Noncash (left out of the statement).</p>
        <ol className="mock-steps-list">
          {q.classify.map((it) => (<li key={it.n}>{it.text}</li>))}
        </ol>
      </>
    ),
    idea: 'Ask one question for each item: is it the day-to-day business (operating), a long-lived asset (investing), or lenders and owners (financing)? If no cash moved at all, it is noncash.',
    reveal: () => (
      <ul className="mock-working">
        {q.classify.map((it) => (<li key={it.n}><b>{it.n}. {it.text}: {CF_CLASS_LABEL[it.answer].split(' (')[0]}.</b> {it.why}</li>))}
      </ul>
    ),
  });
  steps.push({
    key: 'q-b',
    group: g,
    title: 'Part B: adding back and subtracting',
    body: () => (
      <>
        <p className="mock-quote">Starting from net income, choose Add or Subtract for each adjustment to reach net cash from operating activities.</p>
        <ol className="mock-steps-list">
          {q.adjustments.map((r) => (<li key={r.n}>{r.label}</li>))}
        </ol>
      </>
    ),
    idea: 'For each adjustment ask: did the income statement count more than the cash did, or less? If net income is higher than the cash that really moved, subtract. If it is lower, add.',
    reveal: () => (
      <>
        <div className="mock-scroll">
          <table className="mock-data-table">
            <thead><tr><th scope="col">Adjustment</th><th scope="col">Answer</th><th scope="col">Why</th></tr></thead>
            <tbody>
              {q.adjustments.map((r) => (
                <tr key={r.n}><th scope="row">{r.label}</th><td><b>{r.answer}</b></td><td>{r.why}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="meta">Memory aid: a current <b>asset</b> that goes up ties up cash (subtract). A current <b>liability</b> that goes up holds cash back (add). Falling balances do the opposite.</p>
      </>
    ),
  });
  steps.push({
    key: 'q-op',
    group: g,
    title: `Part C: ${q.glBox.label.toLowerCase()} and operating cash flow`,
    quote: `Enter the ${q.glBox.label.toLowerCase()} and the net cash from operating activities.`,
    idea: 'First find the gain or loss by comparing the cash received with the book value. Then walk from net income to operating cash using the adjustments you just chose.',
    reveal: () => (
      <>
        <p><strong>{q.glBox.label}: {money(q.answers.gl)}. Net cash from operating activities: {money(q.answers.op)}.</strong></p>
        <Explain working={[...q.glBox.working, ...q.text.operating]} mistake="Starting from revenue. The indirect method always starts from net income." />
      </>
    ),
  });
  steps.push({
    key: 'q-invfin',
    group: g,
    title: 'Part C: investing and financing',
    quote: 'Enter the net cash from investing activities and the net cash from financing activities. Enter a cash outflow as a negative number.',
    idea: 'Investing is equipment bought and sold. Financing is borrowing, repaying, stock issued and dividends. Cash going out is negative.',
    reveal: () => (
      <>
        <p><strong>Investing: {money(q.answers.inv)}. Financing: {money(q.answers.fin)}.</strong></p>
        <Explain working={q.text.investing} mistake="Using the equipment’s book value. Use the cash that came in." />
        <Explain working={q.text.financing} mistake="Including the noncash purchase. If a note paid for it and no cash moved, it stays out of the statement." />
      </>
    ),
  });
  steps.push({
    key: 'q-cash',
    group: g,
    title: 'Part C: cash at the end of the year',
    quote: 'Enter the cash at December 31, 2026.',
    idea: 'The three sections add up to the change in cash for the year. Add that change to the cash you started with.',
    reveal: () => (
      <>
        <p><strong>Cash at December 31, 2026: {money(q.answers.cash)}.</strong></p>
        <Explain working={q.text.cash} mistake="Reporting the change in cash as the ending balance. You must add it to the opening cash." />
      </>
    ),
  });

}

function effectsSteps(steps, q) {
  const g = `Question ${q.n} · ${q.title}`;
  steps.push({
    key: 'q-intro',
    group: g,
    title: 'Effects on income, liabilities and equity',
    body: () => (
      <>
        {q.intro.map((p, i) => (<p key={i} className="mock-quote">{p}</p>))}
        <ol className="mock-events">
          {q.events.map((e) => (<li key={e.n}>{e.text}</li>))}
        </ol>
        <Explain>
          <p className="mock-formula">Assets = Liabilities + Owners’ equity</p>
          <p><strong>Method for every event.</strong> Name the two accounts it touches. Say what kind of account each is (asset, liability, revenue, expense, equity). Then ask what happens to each total.</p>
          <ul className="mock-working">
            <li><b>Net income = revenue − expenses.</b> Only revenue and expenses move it.</li>
            <li><b>Net income flows into owners’ equity.</b> Revenue up means net income up and equity up. An expense means net income down and equity down.</li>
            <li><b>Stock issued</b> raises equity but is not income. <b>Dividends</b> lower equity but are not an expense.</li>
            <li><b>Swaps change nothing.</b> If one asset replaces another (cash for equipment, a receivable for cash), every total stays the same, so every answer is NE.</li>
          </ul>
        </Explain>
      </>
    ),
  });
  for (const e of q.events) {
    steps.push({
      key: `q-${e.n}`,
      group: g,
      title: `Event ${e.n}: effects`,
      quote: e.text,
      idea: e.idea,
      reveal: () => (
        <>
          <Explain working={e.working} />
          <div className="mock-effects-block">
            <strong>Financial statement effects</strong>
            <EffectChips effects={e.effects} />
          </div>
          <p className="mock-mistake"><strong>Common slip. </strong>{e.mistake}</p>
        </>
      ),
    });
  }
  steps.push({
    key: 'q-totals',
    group: g,
    title: 'Part B: totals for all nine events',
    quote: 'Enter the change in net income, liabilities, owners’ equity and total assets for the nine events together. Enter a decrease as a negative number.',
    idea: 'Add up each total across the nine events. Then check your work with the accounting equation: the change in assets must equal the change in liabilities plus the change in equity.',
    reveal: () => (
      <>
        <p><strong>Net income {money(q.totals.ni)}. Liabilities {money(q.totals.liab)}. Owners’ equity {money(q.totals.eq)}. Total assets {money(q.totals.assets)}.</strong></p>
        <Explain working={[...q.text.ni, ...q.text.liab, ...q.text.eq, ...q.text.assets]} mistake="Forgetting that dividends and stock issued change equity without changing net income." />
      </>
    ),
  });

}

function closingSteps(steps, q) {
  const g = `Question ${q.n} · ${q.title}`;
  steps.push({
    key: 'q-intro',
    group: g,
    title: 'Completing the cycle: closing the books',
    body: () => (
      <>
        {q.intro.map((p, i) => (<p key={i} className="mock-quote">{p}</p>))}
        <TrialBalanceTable tb={q.tb} totals={q.totals} />
        <Explain>
          <p><strong>Why close the books.</strong> Revenue, expenses and dividends measure one year, so each starts again at zero. Closing resets them and moves the year’s result into Retained earnings.</p>
          <p><strong>Temporary accounts</strong> (revenues, expenses, Dividends and Income summary) are closed. <strong>Permanent accounts</strong> (assets, liabilities, equity) are balance sheet accounts that carry forward.</p>
          <ol className="mock-steps-list">
            <li>Close the revenue accounts to Income summary.</li>
            <li>Close the expense accounts to Income summary.</li>
            <li>Close Income summary to Retained earnings. The balance is net income.</li>
            <li>Close Dividends to Retained earnings.</li>
          </ol>
          <p>After closing, a <b>post-closing trial balance</b> lists only the permanent accounts.</p>
        </Explain>
      </>
    ),
  });
  steps.push({
    key: 'q-a',
    group: g,
    title: 'Part A: temporary or permanent',
    body: () => (
      <>
        <p className="mock-quote">For each account, choose T (temporary) or P (permanent).</p>
        <ol className="mock-steps-list">
          {q.classify.map((it) => (<li key={it.n}>{it.name}</li>))}
        </ol>
      </>
    ),
    idea: 'Ask: does this account measure one year (temporary), or is it a balance sheet balance that carries forward (permanent)? Dividends and Income summary are the two that catch people out.',
    reveal: () => (
      <ul className="mock-working">
        {q.classify.map((it) => (<li key={it.n}><b>{it.name}: {TP_LABEL[it.answer]}.</b> {it.why}</li>))}
      </ul>
    ),
  });
  q.closing.forEach((c, i) => {
    steps.push({
      key: `q-ce${i}`,
      group: g,
      title: `Closing entry ${i + 1}: ${c.short.toLowerCase()}`,
      quote: `${c.label}. Enter debits first, and list accounts alphabetically within the debits and within the credits.`,
      idea: c.idea,
      reveal: () => (
        <>
          <EntryTable entries={c.entries} date="December 31" />
          <DealerBox lines={c.dealer} />
          <Explain working={c.working} mistake={c.mistake} />
        </>
      ),
    });
  });
  steps.push({
    key: 'q-c1',
    group: g,
    title: 'Part C: Income summary and retained earnings',
    quote: 'Enter the balance in Income summary after the revenue and expense accounts are closed, and the retained earnings at December 31, 2026, after closing.',
    idea: 'Income summary is a scratchpad. After revenue and expenses are closed into it, what is left is net income. Then retained earnings grows by that profit and shrinks by the dividends.',
    reveal: () => (
      <>
        <p><strong>Income summary: {money(q.answers.is)}. Retained earnings: {money(q.answers.re)}.</strong></p>
        <Explain working={[...q.text.is, ...q.text.re]} mistake="Using net income as the new balance. Retained earnings starts from its January 1 balance." />
      </>
    ),
  });
  steps.push({
    key: 'q-c2',
    group: g,
    title: 'Part C: post-closing trial balance and working capital',
    quote: 'Enter the total debits in the post-closing trial balance and the working capital (current assets minus current liabilities).',
    idea: 'After closing, only balance sheet accounts remain. Debits are the assets. For working capital, use only the assets and liabilities that will be used up or paid within a year.',
    reveal: () => (
      <>
        <p><strong>Post-closing debits: {money(q.answers.pc)}. Working capital: {money(q.answers.wc)}.</strong></p>
        <Explain working={[...q.text.pc, ...q.text.wc]} mistake="Counting the long-term note payable as current." />
      </>
    ),
  });

}

const KIND_BLURB = {
  adjusting: 'nine adjusting entries',
  inventory: 'inventory under three methods',
  equity: 'stock and stockholders’ equity',
  cashflow: 'the statement of cash flows',
  effects: 'the effect of events on income, liabilities and equity',
  closing: 'closing the books',
};
const BUILDERS = { adjusting: adjustingSteps, inventory: inventorySteps, equity: equitySteps, cashflow: cashflowSteps, effects: effectsSteps, closing: closingSteps };
const WRAP_UP = {
  adjusting: ['Read the date line. “Adjustments through November 30 are posted” means only one month is left to record.', 'Ask what has happened to the cash and to the work before you pick an account.', 'A promise is not an event. A signed agreement with nothing delivered needs no entry.'],
  inventory: ['Lower cost of goods sold means higher gross profit. Use it to check your direction in the inventory question.'],
  equity: ['Stock is credited at par. Everything above par goes to APIC for that class.'],
  cashflow: ['Cash flow: start from net income. Add back expenses that used no cash, then adjust for current assets and liabilities. Investing is long-lived assets, financing is lenders and owners.'],
  effects: ['Effects: net income feeds equity. Dividends and stock issued change equity without touching net income. A swap of one asset for another changes nothing.'],
  closing: ['Closing: four entries. Revenues, expenses, Income summary, Dividends. Only balance sheet accounts survive.'],
};

function buildSteps(exam) {
  const steps = [];
  const qs = exam.questions;
  const topics = qs.map((q) => `${KIND_BLURB[q.kind]} (Question ${q.n})`);
  const needsRef = qs.some((q) => ['adjusting', 'equity', 'closing'].includes(q.kind));

  steps.push({
    key: 'start',
    group: 'Start here',
    title: 'How this guided exam works',
    body: () => (
      <>
        <p>This is a mock exam, split into small steps. Every step follows the same pattern:</p>
        <ol className="mock-steps-list">
          <li><b>Read the question.</b> It is quoted at the top of the step.</li>
          <li><b>Understand what is going on.</b> A plain-language sentence, shown straight away.</li>
          <li><b>Try it on paper.</b> Write your own answer before you look.</li>
          <li><b>Show the answer.</b> You get the entry or number, the working, and the usual slip to avoid.</li>
        </ol>
        <p>This exam has three questions: {topics.join(', ')}. The guided steps use <b>{exam.label}</b>{exam.id === 'A' ? ', the mock exam as given' : ''}. Use the exam picker above to guide a different one.</p>
        {needsRef && <p>Two reference steps come first: the DEALER memory trick and the chart of accounts.{qs.some((q) => q.kind === 'adjusting') ? ' The adjusting entries question adds two more: why books are adjusted, and the deferral and accrual table.' : ''} Come back to them any time with the “Jump to” menu.</p>}
        <p>The <b>Account lists</b> button at the bottom of the screen opens the account lists and adjustment types at any time, just as in the timed mock exams.</p>
        <p className="meta">Tip: tick “Show every answer” if you want to read it like a textbook instead of trying each step.</p>
      </>
    ),
  });
  if (needsRef) referenceSteps(steps);
  for (const q of qs) BUILDERS[q.kind](steps, q, exam);

  steps.push({
    key: 'end',
    group: 'Finish',
    title: 'Your exam checklist',
    body: () => (
      <>
        <p>You have been through every kind of question in this exam. Before the real exam, remember:</p>
        <ul className="mock-working">
          {qs.flatMap((q) => WRAP_UP[q.kind]).map((t) => (<li key={t}>{t}</li>))}
          <li>Every entry balances. Total debits equal total credits. Check before moving on.</li>
        </ul>
        <p className="meta">Next: take {exam.id === 'A' ? 'Mock exam 2' : 'a different mock exam'} as a normal timed sitting, with no hints. The numbers change, the method does not.</p>
      </>
    ),
  });
  return steps;
}

export default function GuidedMock({ exam, versions, onPick, onBack }) {
  const steps = useMemo(() => buildSteps(exam), [exam]);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState({});
  const [all, setAll] = useState(false);
  const step = steps[i];
  const revealed = all || open[`${exam.id}:${step.key}`];
  const go = (n) => {
    setI(Math.min(steps.length - 1, Math.max(0, n)));
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="stack-lg">
      <section className="exam-score glass">
        <h2>Guided mock exam</h2>
        <div className="mock-guided-bar">
          <label>
            <span className="meta">Mock exam</span>
            <select value={exam.id} onChange={(e) => { onPick(e.target.value); setI(0); }} aria-label="Which mock exam to guide">
              {versions.map((v) => (
                <option key={v.id} value={v.id}>{v.label}: {v.subtitle}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="meta">Jump to</span>
            <select value={i} onChange={(e) => go(Number(e.target.value))} aria-label="Jump to a step">
              {steps.map((s, n) => (
                <option key={s.key} value={n}>{n + 1}. {s.title}</option>
              ))}
            </select>
          </label>
          <label className="check">
            <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />
            <span>Show every answer</span>
          </label>
        </div>
        <progress value={i + 1} max={steps.length} aria-label={`Step ${i + 1} of ${steps.length}`} />
        <p className="meta">Step {i + 1} of {steps.length}</p>
      </section>

      <article className="mock-q glass" aria-label={`Step ${i + 1}`}>
        <p className="meta">{step.group}</p>
        <h2>{step.title}</h2>
        {step.quote && <blockquote className="mock-quote">{step.quote}</blockquote>}
        {step.idea && (
          <Explain idea={step.idea} />
        )}
        {step.body && step.body()}
        {step.reveal && (
          <>
            {!revealed && (
              <div className="mock-tryit nm-inset">
                <p><strong>Your turn.</strong> Work this out on paper first. Then check it against the answer.</p>
                <button type="button" className="button" onClick={() => setOpen({ ...open, [`${exam.id}:${step.key}`]: true })}>
                  Show the answer and the working
                </button>
              </div>
            )}
            {revealed && <div className="mock-answer">{step.reveal()}</div>}
          </>
        )}
      </article>

      <MockReference exam={exam} />
      <div className="row">
        <button type="button" className="button secondary" onClick={() => go(i - 1)} disabled={i === 0}>Back</button>
        {i < steps.length - 1 ? (
          <button type="button" className="button" onClick={() => go(i + 1)}>Next step</button>
        ) : (
          <button type="button" className="button" onClick={onBack}>Done: back to the exam menu</button>
        )}
        <button type="button" className="button secondary" onClick={onBack}>Exit</button>
      </div>
    </div>
  );
}

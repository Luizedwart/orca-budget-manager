# Orça — Budget Manager

A browser-based quoting prototype for small renovation companies in Portugal. Built with HTML, CSS and vanilla JavaScript. No installation, server, build step or third-party scripts.

**Portfolio project by Luiz Edwart** · [Português](README.pt-BR.md)

## The question

Which estimates have stalled, what is the next action and who owns it? A quotation awaiting measurements is different from an offer awaiting a customer's decision. Orça tracks both the business status and a dated next action.

## Try a 45-second walkthrough

1. Open `index.html` in a modern browser. Use fictional data only.
2. Select **Ações em atraso**. Two sample actions are overdue.
3. Open Casa da Foz. Change **Enviado** to **Aprovado** and save. The overdue count falls to one. Approved value changes from €12,880 to €14,680, and the approval rate from 67% to 75%.
4. Create a new quote with two lines. Use **Imprimir / PDF** to open the print dialog and choose Save as PDF if supported. Save separately to keep the quote.
5. **Repor dados** restores the original sample records after confirmation.

## Decisions

- The top figures cover all records. Filters affect the list and selection total only. Approved value is not revenue collected.
- Values use integer cents and whole quantities. Unit prices are final prices. No tax engine.
- Approval rate = approved / (approved + declined). Drafts and undecided quotes are excluded. With no decisions the rate is undefined.
- Open actions count as overdue before today's date in Europe/Lisbon. Closed quotes leave the work queue.
- The page attempts browser-local storage. Local file persistence varies by browser. No authentication, remote database, audit trail, multi-user sync or outbound messaging.

## Validation

Run `node test.cjs` with Node.js 20+ for logic checks using simulated DOM and storage. Printing, responsive layout and accessibility require a real browser review. This is an independent prototype with fictional examples. No client source code or measured business outcomes.

## Next experiment

Ask three renovation managers to identify which estimate to review first and explain why. Record time, wrong selections and missing information before adding integrations.

## Dashboard v2

![Orça desktop](preview.png)

Select a metric or a day to inspect the underlying quotes. Use Agenda for open actions and Clientes or Equipa to drill down by client or owner. Ctrl+K opens search. CSV exports the current selection or all quotes from the overview. The chart uses current values grouped by creation date. Older records without a creation date are excluded from this chart. Embedded Manrope and Lucide notices are in THIRD-PARTY.txt.

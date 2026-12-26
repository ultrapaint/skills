# Interface copy

The words of a product's own screens, case by case: labels, buttons, confirmations, errors,
empty states, links, settings, dates and numbers.

## Labels and buttons

Both short: "Invoices", "Send invoice", "Save draft". Uppercase is a text style laid over
sentence-case text, never a way of writing it.

A warning says what may go wrong, by when, and what to do about it.
A limit you word includes its own number: "aged 25 and under", "free from €40", not "over €40".
What opens more names it and turns round once open: "Show 8 more refunds", then "Show fewer refunds".
A button with two states either keeps its label and is pressed, in looks and in `aria-pressed`, or
changes its label to what the next press does ("Mute", then "Unmute") with no `aria-pressed`.

## Confirmations

"Delete 3 invoices?" with `Delete invoices` and `Cancel`: the buttons alone answer the question,
and the title names what is lost.

## Errors and hints

One or two sentences, next to what they are about: "Couldn't save the invoice. Check your
connection and try again." A hint says what to do ("Use only letters"), not what is forbidden
("No numbers or symbols"). The user is never to blame.

## Empty states

What this place holds, how to fill it, one action: "No projects yet", "Projects keep your tasks
and files together.", `Create project`. A filtered one names the query and a way out: "No results
for ‘quarterly’. Clear filters".

## Links

"Read the billing docs", "Learn more about exports": each makes sense read alone. When a whole
card is the link, its title is the link text, and no "Read more" sits under it.

## Settings

A toggle: "Send read receipts", not "Read receipts enabled".

## Dates and numbers

"2 Oct 2026" or "2 minutes ago"; relative times for what just happened (a payment or a deadline is exact), absolute ones for what is
planned. The year goes when it is this one, except on what is kept (an invoice, a receipt) or in a
list that crosses years; the day goes when only the month matters; a range people
plan around has both weekdays ("Fri 21 to Mon 24 Nov"). Thousands separated, the currency with the amount: "€1,240.00". A field starts
blank; a format the person can't guess is an example in the hint under it ("GB123456789"), none
for a name, an email or a phone.

## Words the screen already says

A caption that repeats what sits beside it goes: "vs last year" after a change, "Enabled" beside
a switch, "17 rows" under a table, "5 of 5" over a stepper, a title over a toolbar. A plain value
the brief writes as text ("Moderate") stays text, not a coloured badge.

## Lines under labels

None by default (SKILL.md, Restraint). Count the interface's own words, never the data: titles,
labels, the lines under them, hints, intros and empty-state text count; a table's cells, a
record's fields, names, amounts, dates and a message's own text do not. In the first viewport,
at most:

| Kind | Labels with a line | Sentences of the interface's own |
| --- | --- | --- |
| Dashboard | 1 in 4; none on a figure but its delta; none commenting | 0 |
| Phone home | 1 in 3, a value or data; the title and main figure bare | 0, or 1 in an alert |
| Form | none under fields but a needed one; the title bare | 1 outside errors |
| Settings | 1 in 3, on section headers or data rows, not inputs | 3 |
| List | a row's own data only; no hints | 0 on a populated list |

Too much text is judged by what the screen is for, not by a count of all its words. A daily tool
or a screen of data carries few words of its own: when its labels' lines and sentences outweigh
what they label, cut. A first run, an onboarding step, a public page or a consequence to confirm
carries more, as much as the decision it asks for needs. A screen over its kind's limits cuts the
lines that fail the test first: what would the user get wrong without it?

## Check

| You see | Fix |
| --- | --- |
| "Are you sure?" | The question names what is lost: "Delete 3 invoices?" |
| "Something went wrong" | What happened and what to do |
| A hint that lists what is forbidden | What to do |
| A filtered empty state with no way out | The query named, and "Clear filters" |
| "Read more" under a card that is already a link | The card's title as the link |
| A date as `2026-10-02` | "2 Oct 2026" |
| A caption restating the thing beside it | Remove it |
| A line under a figure that judges it or does its arithmetic | Remove it; a marker or target line |
| A fact as a sentence ("Payday is 28 Nov.") | A fragment: "Payday 28 Nov" |
| More lines or sentences of the interface's own than the kind allows (data not counted) | Cut the lines that fail the test |
| A hint giving a vague reason for a personal detail ("to personalise your experience") | The product's own, checkable reason, or no field |
| A plain value turned into a coloured status badge | Plain text |

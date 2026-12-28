# Tables

The anatomy of a table or a list of records: its container, toolbar, header, rows, selection,
pagination and empty states.

Open with it, before the first element: `references/components.md`, `references/iconography.md`,
`references/states.md`.

## Table or not

- Columns are for many rows scanned down. A few facts about one record read inline instead, a
  muted label and its value after it ("Phone (415) 555-0142").
- Below the breakpoint where the columns stop fitting, each row becomes a list item: the
  identity line, then two or three of its facts, its menu at the right.

## Container

- The table sits in one bordered surface, or bare on the page when it is the page. Its outer
  corners take the surface's radius; rows and cells stay square. A table already on a surface
  gets no second frame.
- The page title is the records' name, one or two words ("Customers"), at `18–24px`; no hero. The
  table is named (`aria-labelledby`) by its own title where it has one, else by the page's.
- The title carries the count beside it as muted text ("Customers 1,284"), or no count at all.
- Spacing: padding `16px`; text within a group `8px` apart; groups (toolbar, table, pagination)
  `24px` apart.

## Toolbar

- Above the table, on one row: a segmented control of saved views at the left ("All, Active,
  Archived"), its segments equal (past four views, underlined tabs, a select on a phone); a search
  field and a Filters button at the right; the table's actions in the page header above. A
  reading table may have no primary.
- Search is a field with its magnifier and a placeholder; it needs no label.
- Filters is its word and, when set, its value ("Status: Paid"), no icon. One action clears
  every filter. A long set of filters sits in a sunken well that opens under the toolbar.

## Header row

- Small labels (`12px`, the small style), muted, on a faint band or bare above a hairline. No
  icons; a sort chevron beside each sortable column's label.
- It opens sorted for its main task (the newest, the most severe, the soonest due; by name when no
  order means more), that column marked (`aria-sort`). Sort by value, not text: `212 MB` before `1.4 GB`.

## Rows

- The first cell is the identity: an avatar or logo (initials when there is no photo, never an
  empty disc), the name in the label style over one muted line (an email, a domain). Other cells
  are one line: values in the foreground, metadata (dates, ids, owners) muted.
- A row's second line is the record's own text (a message's opening as its author wrote it, an
  email, a path), never one written for it: no summary of what a message asks, no reason a row
  is flagged in a sentence when a status or a short fact says it.
- A log of changes puts the old and the new value where the eye finds them, in their own cells or as
  "4 → 6" in the foreground, the rest of the entry muted.
- A state most rows share ("In stock", "Active") is plain muted text; the badge goes to the
  exceptions, so a scan down the column finds them. The exception says what it is and the fact that
  makes it one ("New country" as the badge, Portugal beside it); an ordinary row keeps its value,
  muted, never an empty cell.
- Where every row's name opens its record, the name's weight is the link style and the underline
  comes on hover and focus: a column of underlines is a second rule on every row. A short table
  inside a record's page (its last orders) ends each row in a chevron too: nothing there says it is
  a list that opens.
- People take avatars, records their logo or type icon; no other icons in cells.
- The row ends in its main action in view (a "View" link) or a kebab opening an icon-and-label
  menu; edit and delete live in that menu.
- A file on its way up or down shows it in its row, or in one small panel for several: a bar, how much
  has gone ("1.8 of 4 GB") and, past a minute, about how long is left. It never appears finished at once.
- A table whose rows hold controls (a checkbox, a menu) has a link before it, shown on focus, that goes
  past it: "Skip the table".
- Height by the character's density: single-line rows `32–40px` in a technical tool, more in a
  warmer one; a row with a two-line identity runs up to about `72px`. Text `14px`.
- Hover and selection fill the whole row; a hairline or a guide stops at the fill.

## Selection

- A checkbox column at the left. With a selection, the header becomes "3 selected" with the bulk
  actions beside it, or a floating dark bar at the bottom holds them ("3 selected · Export ·
  Archive · Delete"), the destructive one last.
- Escape or one "Clear" ends the selection.
- Select all takes the rows on screen and says so ("50 on this page selected"), with a link to take
  every match ("Select all 1,284"). A bulk action names its count before it runs; a change of filter
  clears the selection, and running an action does not: the rows still in the list stay ticked for the
  next one; a bulk action that fails on some says which.

## Pagination and the edge

- Enough varied rows to read as data. The edge only once the table can pass a page: it pages, loads
  more, or offers "Show 12 more"; a table that stays short has none (`references/states.md`, "Lists
  know their range").
- Whatever says it shows a part ("9 of 1,904", "latest 2 of 112") has the way to the rest beside it: in
  a group, a side list and under every filter too.
- Pages: "Page 1 of 10" with Previous and Next; numbered pages with an ellipsis for long sets; a
  rows-per-page select only where people change it.

## Empty

- A search or filter that finds nothing, centred: a picture of what it would have found (an
  avatar fan, a few logos) only where the character allows imagery, a title ("No customers
  found"), one muted line quoting the query, and one secondary "Clear search" or "Clear
  filters". The recovery is that button only, not again as a link in the line.

## Check

| You see | Fix |
| --- | --- |
| A grey frame around an inset white table | One edge: the surface or the table's border |
| Icons in the header row | Labels only, a sort chevron where it sorts |
| An icon in the Filters button | The word, and its value when set |
| "9 of 1,904" at the foot of a list that just stops | "Show 50 more", pages, or the link to all of them |
| "Showing page 1 of 10" beside the numbered pages, "4 rows" over four rows no search or filter has cut | Remove it |
| Every cell in one muted size and weight | The identity in the label style, values foreground |
| A green badge on every healthy row | Muted text; badges on the exceptions |
| The ticks gone after a bulk change | The rows stay ticked for the next action |
| Every name in the column underlined at rest | Its weight; the underline on hover and focus |
| A file that is there, or a "Downloading" that fades, the moment it is asked for | A bar and how much has gone, until it is done |
| Fifty Tab stops between the toolbar and what follows the table | "Skip the table", shown on focus |
| Two-line rows in a dense technical table | One line, `32–40px` |
| Five saved views or more squeezed into segments, or tabs that scroll on a phone | Underlined tabs; a select on a phone |

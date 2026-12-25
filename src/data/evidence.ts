// Public, dated measurements used by project previews, case studies and CVs.
// Definitions matter: these are workflow events, not distinct physical items or uptime.
export const evidence = {
  storagepal: {
    pages: '12',
    responseBefore: '9.1 s',
    responseAfter: '0.884 s',
    // Orders: a count from the production database (created, not cancelled), October 2025 to September 2026
    // vs October 2023 to September 2024, the year before Khalil joined. Never revenue, which stays off the site.
    // Recent orders can still be cancelled: re-check these before changing the review date.
    ordersUp: '98%',
    ordersUpNonLuggage: '30%',
    // Calls asking how to find the warehouse, counted by Khalil in Aircall: the month after the new
    // customer emails (with map, entrance photos and arrival steps) vs the month before. Commits date the
    // emails to August 2026, but Khalil has not confirmed the month (26 Dec 2026), so no text names it.
    // Not reproducible from the repo or the growth engine. Claim the timing, not the cause.
    arrivalCallsDown: '30%',
    // AI shopping assistant: orders created 4 Aug - 20 Dec 2026 (not cancelled) that are linked to a stored
    // assistant conversation, as a share of all such orders: 10.8% (8% to 15% by month). Counted 21 Dec 2026
    // on the production database. A share only, never the counts; recent orders can still be cancelled.
    assistantOrderShare: 'one order in ten',
    // The assistant's rule "add first, ask least" (14 Oct 2026). Conversations 4 Aug - 14 Oct vs 15 Oct - 20 Dec 2026,
    // counted 21 Dec 2026 on the production database (the team's test chats left out where the system marks them):
    // 4.6 then 3.1 messages on average; 19% then 17% ended in a paid order. The size question: about a quarter of the
    // first 88 conversations (the platform's own docs). Shares only; it saves time, nothing says it sells more.
    assistant: {
      sizeQuestions: 'about a quarter',
      shorter: 'a third',
      messagesBefore: '4.6',
      messagesAfter: '3.1',
      paidBefore: '19%',
      paidAfter: '17%',
      // assistantOrderShare as a figure for a metric card.
      orderShare: '1 in 10',
    },
    // The booking bar (live 9 Dec 2026): one page block on the homepage and the landing pages that holds what
    // was on five pages (the site page, the catalog, the reservation page, the sign-in page, the checkout).
    bookingPagesBefore: '5',
    // November 2026 platform upgrade (5 to 19 Nov), from the upgrade brief (kept outside this repo).
    // Catalog: median page server time on each production server, not a full page load in a browser.
    // Smoke tool: ~1,480 requests per run, compared with the previous run. Orders: say only "no orders were lost".
    upgrade: {
      catalogBefore: '299 ms',
      catalogAfter: '98 ms',
      invoiceExport: '22.5 s',
      testsBefore: '647',
      testsAfter: '884',
      smokeRequests: '1,480',
    },
    preview: 'Twelve staff screens, one shared list system.',
    period: 'Orders: Oct 2025 - Sep 2026 compared with Oct 2023 - Sep 2024. This counts orders, not money, and leaves out canceled ones. Catalog: median server response, not full page load, in a local benchmark of 15 runs per version on the same database, September 2026. Booking: one bar since December 9, 2026.',
    metrics: [
      { value: '98%', label: 'more orders in Oct 2025 - Sep 2026 than in the year before I joined' },
      { value: '0.884 s', label: 'median catalog server response, down from 9.1 s' },
      { value: '5 → 1', label: 'pages to book: the booking bar holds the whole order and the payment' },
    ],
  },
  sps: {
    weekdays: '120 / 120',
    sessions: '1,348',
    verifications: '7,470',
    bayChanges: '8,847',
    bayMoves: '3,602',
    preview: 'Completed scan sessions on every weekday in the measured period.',
    period: 'Production use, April 13 - September 25, 2026. Counts reviewed September 26.',
    metrics: [
      { value: '120 / 120', label: 'weekdays with a completed scan session' },
      { value: '1,348', label: 'completed scan sessions' },
      { value: '3,602', label: 'recorded moves between storage locations' },
    ],
  },
  ravenclip: {
    daysToCustomer: '105',
    customers: '3',
    preview: 'First external paying customer 105 days after the first commit.',
    period: 'First commit: May 24, 2026. First external payment: September 6. Customers and posts: September 26.',
    metrics: [
      { value: '105 days', label: 'from first commit to first external paying customer' },
      { value: '3', label: 'paying customers as of September 26, 2026' },
      { value: '30 / 30', label: 'posts from paying customers published automatically' },
    ],
  },
} as const;
export type ProjectId = keyof typeof evidence;

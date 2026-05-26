export const SAMPLE_BUGS = [
  {
    id: 1,
    title: "Login page crashes on empty password submit",
    description:
      "When a user submits the login form with an empty password field, the app throws an unhandled TypeError in AuthService.validate() and the page goes blank. Reproducible 100% of the time on Chrome 123 and Firefox 124.",
    priority: "Critical",
    status: "Open",
    assignee: "Alice Chen",
    createdAt: "2025-05-01",
  },
  {
    id: 2,
    title: "Dashboard chart renders off-screen on mobile",
    description:
      "The weekly activity chart in the dashboard overflows its container on viewports narrower than 420 px. The SVG element does not shrink and causes a horizontal scrollbar to appear.",
    priority: "High",
    status: "In Progress",
    assignee: "Ben Torres",
    createdAt: "2025-05-03",
  },
  {
    id: 3,
    title: "User avatar fails to load for accounts with spaces in username",
    description:
      "Profile avatars return a 404 when the username contains spaces because the image URL is constructed without URL-encoding the username segment. Affects roughly 12% of user base.",
    priority: "Medium",
    status: "In Progress",
    assignee: "Sara Kim",
    createdAt: "2025-05-05",
  },
  {
    id: 4,
    title: "Dark mode toggle resets on page refresh",
    description:
      "The dark / light mode preference is stored in component state and is not persisted to localStorage. Refreshing the page always reverts to the default light theme regardless of the user's previous selection.",
    priority: "Low",
    status: "Open",
    assignee: "David Lam",
    createdAt: "2025-05-06",
  },
  {
    id: 5,
    title: "CSV export silently drops rows with special characters",
    description:
      "Exporting a data table to CSV omits rows where any cell contains a comma, double-quote, or newline character. The missing rows issue is invisible to the user since no warning is shown.",
    priority: "High",
    status: "Open",
    assignee: "Priya Nair",
    createdAt: "2025-05-07",
  },
  {
    id: 6,
    title: "Notification bell shows stale count after read",
    description:
      "The unread notification counter badge on the bell icon does not decrement after a user reads a notification. The count only refreshes on a full page reload, not on SPA navigation.",
    priority: "Medium",
    status: "Fixed",
    assignee: "Alice Chen",
    createdAt: "2025-04-28",
  },
  {
    id: 7,
    title: "Search results page ignores URL query param on direct link",
    description:
      "Navigating directly to /search?q=keyword renders the search input empty and shows no results. The query param is not read during component mount, so deep links and shared searches are broken.",
    priority: "High",
    status: "Fixed",
    assignee: "Ben Torres",
    createdAt: "2025-04-25",
  },
  {
    id: 8,
    title: "Tooltip z-index conflict with sticky table headers",
    description:
      "Action button tooltips inside data tables are clipped behind sticky column headers. Setting a higher z-index on the tooltip container resolves it, but this needs to be done globally to avoid regressions.",
    priority: "Low",
    status: "Open",
    assignee: "Sara Kim",
    createdAt: "2025-05-08",
  },
  {
    id: 9,
    title: "Password reset email links expire too quickly",
    description:
      "Password reset tokens are set to expire after 5 minutes, which is too short for users checking email on slow connections or in low-connectivity regions. Proposed new TTL is 30 minutes.",
    priority: "Medium",
    status: "In Progress",
    assignee: "Priya Nair",
    createdAt: "2025-05-09",
  },
  {
    id: 10,
    title: "Admin panel accessible without 2FA when SSO is used",
    description:
      "Users who authenticate via SSO bypass the two-factor authentication check entirely before accessing the /admin route. The middleware short-circuits after SSO validation and never invokes the 2FA guard.",
    priority: "Critical",
    status: "Open",
    assignee: "David Lam",
    createdAt: "2025-05-10",
  },
];

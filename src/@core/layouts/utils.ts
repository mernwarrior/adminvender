// ** Types
import { NavGroup, NavLink } from 'src/@core/layouts/types'
import { NextRouter } from 'next/router'

/**
 * Check for URL queries as well for matching
 * Current URL & Item Path
 *
 * @param item
 * @param activeItem
 */
export const handleURLQueries = (router: NextRouter, path: string | undefined): boolean => {
  if (Object.keys(router.query).length && path) {
    const arr = Object.keys(router.query)

    return router.asPath.includes(path) && router.asPath.includes(router.query[arr[0]] as string) && path !== '/'
  }

  return false
}

/**
 * Check if the given item has the given url
 * in one of its children
 *
 * @param item
 * @param currentURL
 */
export const hasActiveChild = (item: NavGroup, currentURL: string): boolean => {
  const { children } = item

  if (!children) {
    return false
  }

  for (const child of children) {
    if ((child as NavGroup).children) {
      if (hasActiveChild(child, currentURL)) {
        return true
      }
    }
    const childPath = (child as NavLink).path

    // Check if the child has a link and is active
    if (
      child &&
      childPath &&
      currentURL &&
      (childPath === currentURL || (currentURL.includes(childPath) && childPath !== '/'))
    ) {
      return true
    }
  }

  return false
}

/**
 * Check if this is a children
 * of the given item
 *
 * @param children
 * @param openGroup
 * @param currentActiveGroup
 */
export const removeChildren = (children: NavLink[], openGroup: string[], currentActiveGroup: string[]) => {
  children.forEach((child: NavLink) => {
    if (!currentActiveGroup.includes(child.title)) {
      const index = openGroup.indexOf(child.title)
      if (index > -1) openGroup.splice(index, 1)

      // @ts-ignore
      if (child.children) removeChildren(child.children, openGroup, currentActiveGroup)
    }
  })
}

export const PAYMENT_FILTERS = [
  // { label: "All", value: "" },
  { label: "Stripe", value: "stripe" },
  { label: "PayU", value: "payu" },
  { label: "payfast", value: "payfast" },
];

export const STATUS_OPTIONS = [
  { label: 'All', value: '' },
  { label: 'KYC Submitted', value: 'kyc_submitted' },
  { label: 'KYC Failed', value: 'kyc_failed' },
  { label: 'Pending', value: 'pending' },
  { label: 'Completed', value: 'completed' },
]
export const TICKET_STATUS = Object.freeze({
  PENDING: "pending",
  DRAWN: "drawn",
  WINNER: "winner",
});

export type TicketStatus =
  (typeof TICKET_STATUS)[keyof typeof TICKET_STATUS];


  export const DATE_FILTERS = [
    { label: "All Time", value: "all" },
  { label: "Today", value: "today" },
  { label: "1 Week", value: "1week" },
  { label: "1 Month", value: "1month" },
  { label: "2 Months", value: "2month" },
  { label: "3 Months", value: "3month" },
  { label: "Custom", value: "custom" },
];

export const STATUS_FILTERS = [
  { label: "All", value: "all" },
  { label: "Approved", value: "approved" },
  { label: "Pending", value: "pending" },
  { label: "Rejected", value: "rejected" },
];

// export const WITHDRAWAL_STATUS = Object.freeze({
//  PENDING: "pending",
//  APPROVED: "approved",
//  REJECTED: "rejected",
// });

export const WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

/**
 * Gets the top n priority notifications based on weight and recency.
 * @param {Array} notifications - Array of notification objects
 * @param {Number} n - Number of top notifications to return
 * @param {String} filterType - Type to filter by (optional)
 * @param {Set} readIds - Set of IDs that are marked as read
 * @returns {Array} Top n notifications
 */
export function getTopPriorityNotifications(notifications, n = 10, filterType = "All", readIds = new Set()) {
  // 1. Filter out read notifications and apply type filter
  let filtered = notifications.filter((notif) => {
    const isUnread = !readIds.has(notif.ID);
    const matchesType = filterType === "All" || notif.Type === filterType;
    return isUnread && matchesType;
  });

  // 2. Sort by Priority (Weight) -> then Recency (Timestamp)
  filtered.sort((a, b) => {
    const weightA = WEIGHTS[a.Type] || 0;
    const weightB = WEIGHTS[b.Type] || 0;
    
    if (weightA !== weightB) {
      return weightB - weightA; // Higher weight first
    }
    
    // If weights are equal, sort by Timestamp descending
    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();
    return timeB - timeA;
  });

  // 3. Return top n
  return filtered.slice(0, n);
}

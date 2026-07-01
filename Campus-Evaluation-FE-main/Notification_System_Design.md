# Stage 1: Priority Algorithm

Here is my approach for sorting the top N notifications for the priority inbox.

### 1. Weights
I assigned static integer weights to each type of notification so we can easily compare them:
- Placement = 3 (Highest)
- Result = 2
- Event = 1 (Lowest)

### 2. How the Sorting Works
To get the top 10 notifications on the frontend, I do the following:
1. First, I filter out any notifications that have already been marked as read.
2. Then I use a standard javascript `sort()`:
   - If two notifications have different types, the one with the higher weight goes first.
   - If they have the same weight (e.g. both are "Placement"), I parse their timestamps and put the newer one first.
3. Finally, I just use `.slice(0, n)` to grab the top `n` elements (default 10).

### Handling new incoming data
Right now, since the API pagination limits the payload size, doing a quick `O(N log N)` sort on the frontend array is perfectly fine and very fast. If the data size was massive, we could optimize this by using a max-heap or inserting incoming notifications into a pre-sorted array, but the native array sort is more than enough for a UI client.

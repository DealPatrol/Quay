# After Six — daily cash agent

This is the operator for the one Quay product that can take a card without shipping a lie: the Missed-Call Rescue Kit (`prod_missed_call_kit`, $47) and the 14-day answering pilot behind it ($147/mo after day 15, $50 per booked job, $397 cap).

Shopify store "My Store" is not this bot. It has products and zero inventory. Do not flip those to in-stock from here.

## Run

```bash
node bots/cash-sprint/today.mjs
# or
npm run cash
```

No network. No keys. It prints today's dial list, the pitch, and the money math.

The same desk, with a call log, is the After Six app. The script is the thing you can run on a timer.

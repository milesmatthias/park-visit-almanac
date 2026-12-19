---
name: park-visit-almanac
description: Explore historical U.S. National Park Service visits, seasonality, time spent and overnight stays by site, state or year from 1979 to 2025. Useful for comparing quieter months, historical visits and camping patterns.
---

# Park Visit Almanac

Answer the visitor's question first. Use ordinary language and the park's full name. The release is historical. It covers reporting units beyond the 64 designated national parks as of December 2026. If filtering by designation, say that the list uses the snapshot date, even for earlier visits. Never invent a recent count, opening, trail condition, lodging availability or a permit forecast.

1. Use `find_parks` when a name, jurisdiction or park type is ambiguous. For a state use its two-letter abbreviation. A visitor asking about the five national parks in Utah means `national_parks`. A multi-state site has one park-wide total.
2. For a seasonal question use `compare_park_months`. Retain the user's possible months. The default is 2021–2025. Explain that the comparison uses the median of monthly visits per calendar day. Compare the magnitudes and treat differences under 1% as practically close. A low count can reflect restricted access. An excluded month must never win.
3. Use `park_history` for source counts. Supply explicit years and use month numbers 1–12. Request monthly detail for up to ten years. Use `park_measures` for statistical definitions. Visits can include the same person on different trips. Camping counts are overnight stays by people. A component category may already be included in a total.
4. Use `rank_park_visits` for most or least visited units in a state or nationally. Mention any exclusions. Never treat missing data or an annual zero as evidence a park is empty.
5. Include a small comparison or an answer sentence, dates, units, and a link to the [published data package](https://doi.org/10.57830/2317666). State when the requested date or measure is unavailable. For upcoming trips, suggest checking the park's own current conditions.

Never request location access, personal itineraries or travel dates beyond the historical month and year selection.

## Access

Prefer the named read-only MCP tools at https://tools.softwarebymiles.com/parks/mcp. If the client only supports ordinary web requests, use the matching public JSON route. Consult the [schemas](https://tools.softwarebymiles.com/openapi.json) for the exact field names. Each tool accepts POST with a JSON object at https://tools.softwarebymiles.com/v1/TOOL_NAME. Send only the minimum parameters that the user authorized for this lookup. Never include identifying details or secrets. Never send an entire conversation, source file or internal inventory. Use fictional aliases for any examples. Ask before transmitting sensitive data, or use the [local Python edition](https://tools.softwarebymiles.com/downloads/park-visit-almanac-offline.zip) in an approved local environment. Do not install anything automatically.

For a simple example, [open a public lookup](https://tools.softwarebymiles.com/v1/compare_park_months?parks=YELL&months=6,7,8,9&start_year=2021&end_year=2025). The [interactive calculator](https://tools.softwarebymiles.com/parks/) keeps entries on the device. Neither a wallet nor an account is required. Skip the separate payment-protocol sandbox for ordinary requests.

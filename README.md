# Park Visit Almanac

**Which month was quieter at Yellowstone if our family could travel between June and September?**

For 2021–2025, September had about 27,986 recreation visits per day at the median. August was within 23 visits per day. Both were about 11% below July. That small gap between August and September is a good reason to check which month fits the trip.

[Try the calculator](https://tools.softwarebymiles.com/parks/) · [See example JSON](https://tools.softwarebymiles.com/v1/compare_park_months?parks=YELL&months=6,7,8,9&start_year=2021&end_year=2025) · [Agent plugin](https://tools.softwarebymiles.com/downloads/park-visit-almanac.zip) · [All park counts in CSV](https://tools.softwarebymiles.com/downloads/park-visits-csv.zip)

## Ask an agent

> Which months from June to September had the lowest typical daily visits at Yellowstone from 2021 through 2025?

Connect an MCP client to **`https://tools.softwarebymiles.com/parks/mcp`** using Streamable HTTP with no authentication. The server is read-only. It receives the arguments of each remote call. Use made-up aliases and omit identifying details. For a client using a generic HTTP MCP configuration, the entry looks like this.

~~~json
{
  "mcpServers": {
    "park-visit-almanac": {
      "type": "http",
      "url": "https://tools.softwarebymiles.com/parks/mcp"
    }
  }
}
~~~

The [portable plugin](https://tools.softwarebymiles.com/downloads/park-visit-almanac.zip) includes a manifest, remote MCP configuration and [skill](skills/park-visit-almanac/SKILL.md). You can also use the skill with an HTTP-capable agent. Support for importing a plugin varies by client. The public server works independently of any directory listing.

- [Find a park or historic site](https://tools.softwarebymiles.com/developers/#find_parks) with `find_parks`
- [Compare quieter months](https://tools.softwarebymiles.com/developers/#compare_park_months) with `compare_park_months`
- [Look up historical counts](https://tools.softwarebymiles.com/developers/#park_history) with `park_history`
- [Compare parks in a state or across the U.S.](https://tools.softwarebymiles.com/developers/#rank_park_visits) with `rank_park_visits`
- [List available visitor statistics](https://tools.softwarebymiles.com/developers/#park_measures) with `park_measures`

## Call the API

~~~sh
curl -sS 'https://tools.softwarebymiles.com/v1/compare_park_months?parks=YELL&months=6,7,8,9&start_year=2021&end_year=2025'
~~~

For JSON clients, POST the following body to `https://tools.softwarebymiles.com/v1/compare_park_months`.

~~~json
{
  "parks": [
    "YELL"
  ],
  "months": [
    6,
    7,
    8,
    9
  ],
  "start_year": 2021,
  "end_year": 2025
}
~~~

[All parameters and examples](https://tools.softwarebymiles.com/developers/#parks) · [OpenAPI](https://tools.softwarebymiles.com/openapi.json) · [Download the offline Python edition](https://tools.softwarebymiles.com/downloads/park-visit-almanac-offline.zip)

## Test a zero-cost MPP request

The same example works on `POST /mpp/park-months` with a signed proof. [Run it in your browser](https://tools.softwarebymiles.com/developers/#proof) to see the 402 challenge and 200 result with a receipt. The [sample client](examples/proof.mjs) uses mppx 0.10.1 and viem 2.56.9 under Node 22+. It generates an unfunded key in memory, checks the requested amount is zero, pins Tempo Moderato and disables RPC. There is no transfer. Send exactly the same body on the retry. An expired or reused proof requires a fresh challenge.

## Sources and limits

The [2025 National Park Service data package](https://doi.org/10.57830/2317666) is [CC0](https://catalog.data.gov/dataset/nps-visitor-use-statistics-data-package-2025). The monthly comparison uses the median of daily averages across years. Missing, zero and negative months are excluded from seasonal rankings. Closures can reduce visits. These historical numbers cannot predict current access, trail conditions or reservation availability.

Visits may include repeat trips. Park-wide historical averages cannot predict a particular day, trail, opening or reservation.

[Privacy](PRIVACY.md) · [Report a reproducible issue](https://github.com/milesmatthias/park-visit-almanac/issues/new). Use synthetic data and include the expected result and source. Reports are public. This independent project is provided by [Software by Miles](https://tools.softwarebymiles.com/).

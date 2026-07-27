<img src="nodes/Seerr/seerr.svg" width="90" align="right" alt="Seerr" />

# n8n-nodes-seerr

[![npm version](https://img.shields.io/npm/v/n8n-nodes-seerr.svg)](https://www.npmjs.com/package/n8n-nodes-seerr)
[![npm downloads](https://img.shields.io/npm/dm/n8n-nodes-seerr.svg)](https://www.npmjs.com/package/n8n-nodes-seerr)
[![License: MIT](https://img.shields.io/npm/l/n8n-nodes-seerr.svg)](./LICENSE)

Community node for **n8n** to interact with **[Seerr](https://github.com/seerr-team/seerr)** — the free and open-source media request manager (the independent successor to Overseerr / Jellyseerr). It drives Seerr's v1 API from your n8n workflows using a secure stored credential.

## Installation

Go to **Settings → Community Nodes → Install** and enter `n8n-nodes-seerr`.

## Credentials

| Field | Description |
|---|---|
| Base URL | Base URL of the Seerr instance, e.g. `http://seerr:5055`. No trailing slash. |
| API Key | Seerr API key (**Settings → General → API Key**). Sent as the `X-Api-Key` header. |

## Operations

| Resource | Operations |
|---|---|
| Request | Get Many, Get, Create, Approve, Decline, Delete |
| Search | Search (by title) |
| Media | Get Many |
| User | Get Many |
| Status | Get |

### Usage example

**List pending requests**: Resource `Request` → Operation `Get Many` → add a filter `Filter = pending`.

**Request a movie**: Resource `Request` → Operation `Create` → Media Type `Movie`, Media ID (TMDB) `27205`. Sample output:

```json
{
  "id": 42,
  "type": "movie",
  "status": 1,
  "media": { "tmdbId": 27205, "status": 3 },
  "createdAt": "2026-07-27T10:00:00.000Z"
}
```

## Compatibility

Seerr shares its `/api/v1` surface with Overseerr and Jellyseerr, so this node also works against those instances — but use the dedicated `n8n-nodes-overseerr` / `n8n-nodes-jellyseerr` packages where appropriate.

## License

MIT

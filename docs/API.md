# API Reference

## Base Routes

- `GET /health`
- `POST /bfhl`

## POST /bfhl

Accepts a JSON body with a `data` array of strings.

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

### Processing Rules

- Trim each string before validation
- Accept only edges matching `^[A-Z]->[A-Z]$`
- Reject self-loops such as `A->A`
- Track invalid entries in input order
- Track duplicate edges once after trimming and validation
- Apply first-parent-wins for multi-parent conflicts
- Build connected components using undirected adjacency
- Detect directed cycles with DFS visit states
- Return nested tree objects for valid non-cyclic components

### Successful Response Fields

- `user_id`
- `email_id`
- `college_roll_number`
- `hierarchies`
- `invalid_entries`
- `duplicate_edges`
- `summary`

### Error Responses

- `400` for malformed request body or invalid JSON
- `405` for unsupported methods on `/bfhl`
- `404` for unknown routes
- `500` for unexpected server errors


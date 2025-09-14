# Parser Test Inputs

Test these inputs with the `/api/parse` endpoint to verify natural language processing.

## Test Cases

### 1. "Call Bob tomorrow 9am #work 20min urgent"

**Expected Result:**
```json
{
  "title": "Call Bob",
  "notes": "",
  "due": "2024-01-16T09:00:00.000Z",
  "estimateMinutes": 20,
  "priority": "high",
  "tags": ["work", "call"]
}
```

### 2. "Write blog post Saturday 2 hours"

**Expected Result:**
```json
{
  "title": "Write blog post Saturday",
  "notes": "",
  "due": "2024-01-20T00:00:00.000Z",
  "estimateMinutes": 120,
  "priority": "low",
  "tags": ["write"]
}
```

### 3. "Pay electricity bill by 2025-09-30 low priority"

**Expected Result:**
```json
{
  "title": "Pay electricity bill",
  "notes": "",
  "due": "2025-09-30T00:00:00.000Z",
  "estimateMinutes": 0,
  "priority": "low",
  "tags": []
}
```

### 4. "Review PR #342 45min"

**Expected Result:**
```json
{
  "title": "Review PR",
  "notes": "",
  "due": null,
  "estimateMinutes": 45,
  "priority": "low",
  "tags": ["review"]
}
```

## Testing Instructions

1. Start the server: `npm run dev`
2. Use curl or Postman to test:

```bash
curl -X POST http://localhost:4000/api/parse \
  -H "Content-Type: application/json" \
  -d '{"text": "Call Bob tomorrow 9am #work 20min urgent"}'
```

3. Or test through the frontend by adding tasks and checking the network tab

## Notes

- Dates will vary based on when you run the test
- "Tomorrow" and "Saturday" are relative to the current date
- The parser extracts:
  - **Due dates**: from natural language (tomorrow, Saturday, specific dates)
  - **Time estimates**: from patterns like "20min", "2 hours", "45min"
  - **Priority**: from keywords (urgent→high, low priority→low, default→low)
  - **Tags**: from hashtags (#work) and common keywords (call, write, review)
  - **Title**: remaining text after removing parsed elements
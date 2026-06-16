# Developer — Reference

## Implementation Notes Template

Append to the feature file after implementation:

```markdown
## Implementation Notes
- **Agent:** developer
- **Timestamp:** {ISO 8601}
- **Confidence:** {0.00–1.00}

### Files Changed
| File | Action | Summary |
|---|---|---|
| `{path}` | {created | modified | deleted} | {one-line description} |

### Technical Decisions
- {Decision 1: what and why}
- {Decision 2: what and why}

### Acceptance Criteria Status
- [x] {Completed criterion}
- [ ] {Remaining criterion}
```

## Confidence Scoring Rubric

| Factor | Weight | Description |
|---|---|---|
| Spec clarity and completeness | 0.20 | Was the spec unambiguous? |
| Code correctness confidence | 0.30 | Will this work as intended? |
| Integration risk | 0.20 | Could this break existing features? |
| Standards compliance | 0.15 | Does the code follow all coding standards? |
| Edge case coverage | 0.15 | Are edge cases handled? |

**Score** = weighted sum of factor scores (each 0.00–1.00).

**Threshold:** >= 0.75 to proceed. Below 0.75 triggers mandatory escalation.

## Avlo Codebase Patterns

### Frontend Component

```typescript
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const FeatureComponent = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["feature-data"],
    queryFn: async () => {
      const { data, error } = await supabase.from("table").select("*");
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <div>Loading...</div>;

  return <div className="p-4">{/* content */}</div>;
};
```

### Edge Function

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { corsHeaders } from "../_shared/cors.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { param } = await req.json();
    // validate inputs
    // process
    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
```

## High-Risk Areas (Lower Threshold: 0.85)

- Authentication and authorization logic
- Payment and subscription handling
- Child data privacy and storage
- Database migration files
- Supabase RLS policies
- API key or secret handling

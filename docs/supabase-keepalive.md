# Supabase keepalive

Apply [the keepalive migration](../supabase/migrations/202611300001_keepalive.sql)
to the Supabase project used by the deployment. The health table exposes only
one static row to requests made with the project's publishable key.

Under the GitHub repository's **Settings → Secrets and variables → Actions**,
add the following settings.

| Kind | Name | Value |
| --- | --- | --- |
| Variable | `SUPABASE_URL` | The project's HTTPS URL |
| Secret | `SUPABASE_PUBLISHABLE_KEY` | The project's `sb_publishable_` key |
| Secret | `SUPABASE_KEEPALIVE_HEARTBEAT_URL` | Optional HTTPS success-ping URL from an external monitor |

Configure the external monitor to alert after 24 hours without a success ping.
This catches a paused project and missed GitHub runs. The workflow sends the
ping only after Supabase returns the expected row.

Once the workflow is on the default branch, select **Actions → Supabase
keepalive → Run workflow** to verify it. The scheduled check runs every six
hours at minute 17 UTC. If the workflow reports HTTP 540, resume the project
from the Supabase dashboard and run the workflow again.

Supabase Free projects can still pause after a period of low activity. Paid
plans are exempt from inactivity pausing. GitHub disables scheduled workflows
in public repositories after 60 days without repository activity.

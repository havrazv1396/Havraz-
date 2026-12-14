# Hooraz Flutter app

The Flutter app is kept in this folder so the existing Next.js/Cloudflare project is preserved.

## Supabase setup
1. Create a Supabase project.
2. Run supabase/schema.sql in the SQL Editor.
3. Add GitHub Actions repository secrets named SUPABASE_URL and SUPABASE_ANON_KEY.
4. Build locally:
   flutter pub get
   flutter build apk --release --dart-define=SUPABASE_URL=https://YOUR_PROJECT.supabase.co --dart-define=SUPABASE_ANON_KEY=YOUR_ANON_KEY

Never use the service_role key in the mobile app.

## Current scope
Email auth, active opportunity list, detail page, activity registration, and user activity history.
This is a tracker only; it does not automate third-party tasks or make/guarantee payments.

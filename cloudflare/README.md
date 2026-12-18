# GameBox production

https://gamebox.chipinworks.co.uk/ runs on the gamebox Worker. Bind DB to the existing GameBox D1 database. The production entry is gamebox.mjs. Keep the version constant in sync with each deployment. The static game files come from the existing GitHub Pages deployment. Only the Worker enforces player roles. Source assets on Pages remain public.

Run node test.mjs from this directory using Node 24. The in-memory fixture uses test-schema.sql and migration.sql. Never run the test schema on production.

Production already has migration.sql. Configure RESEND_API_KEY as an encrypted Worker secret and MAIL_FROM as a verified sender to enable email in Profile and password resets. Until configured, use one-use recovery keys. Never commit secrets or invitation codes.

Online score events come from the game client. These casual matches are unsuitable for prizes or competitive ranking.

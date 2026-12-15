# How emails get from the website to Mailchimp (for Paul)

## What happens today
1. A visitor types their email into the **free recipe book** box on the website and presses the button.
2. The site emails them the PDF straight away, and keeps a copy of their address in the website's own database (that is how the website's unsubscribe link works).
3. Once Mailchimp is connected (see below), the same address is also added to your **Mailchimp audience** with the tag `recipe-book`. This is the list you send your email template to.

People who fill in the contact/enquiry form are **not** added to Mailchimp. They asked a question, not to join a mailing list.

## What you need to do in Mailchimp (once)
1. Log in to Mailchimp and make sure you have an **Audience** (Audience > All contacts). One audience is enough.
2. Set up your **sender**: Account > Settings > Domains > verify `mindfullfoodfitness.com`, so your emails come from `paul@mindfullfoodfitness.com` and don't land in spam.
3. Add your **template**: Content > Email templates > Create, or paste your existing one in.
4. Send me three things so I can connect the website:
   - an **API key** (Account > Extras > API keys > Create A Key). Treat it like a password and send it privately, not in a chat group.
   - the **server prefix**: the last bit of the API key after the dash, for example `us21`.
   - the **Audience ID**: Audience > Settings > Audience name and defaults.

## Sending an email to your list
1. Campaigns > Create > Email > Regular.
2. Pick your audience. To email only the recipe-book people, choose **Segment or tag** and pick `recipe-book`.
3. Choose your template, write the email, send a test to yourself, then schedule or send.
4. Mailchimp adds its own **unsubscribe** link and handles the people who opt out. Only email people who signed up through the website, and don't import old lists unless they agreed to hear from you.

## Good to know
- If someone unsubscribes in Mailchimp, they will **not** be re-added if they fill in the recipe book form again.
- The recipe book PDF still goes out by email even if Mailchimp is down or not connected yet.
- If you would rather have Mailchimp's own sign-up form on the site, tell me and I'll swap it in. The link to that form is all I need.

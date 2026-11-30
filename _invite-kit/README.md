# ServiceLink passcode invitations

This folder is not published, because GitHub Pages skips folders that start with `_`. It holds the tools for making invitations.

- `template.html` is the invitation design (nude, champagne and gold, with florals).
- `make_invite.py` builds one locked invitation page for a client.
- `example-event.json` shows the wedding details the generator needs.

## Making an invitation for a client

```
python3 _invite-kit/make_invite.py event.json guests.csv --out /tmp/build
```

- Copy `/tmp/build/site/invites/<slug>/` into `invites/` in this repository.
- The invitation then opens at `https://servicelinkzm.com/invites/<slug>/`.
- Give the code sheet in `/tmp/build/private/` to the couple only.

`guests.csv` columns: `name, greet, party, table, seats, wa, code`. Only `name` is required.

If you rebuild an invitation, pass the previous code sheet back in as `guests.csv`. That way guests keep the codes they already have.

## Never commit guest lists or code sheets

This repository is public. Each page holds the wedding and guest details encrypted, and each guest's own code is what unlocks them.

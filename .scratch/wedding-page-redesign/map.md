# A design language for the wedding page

Label: wayfinder:map

## Destination

A design language drawn from the save the date and the wedding invite, written down in `wedding/DESIGN.md` and applied to `/wedding/` as its own design. The printed pieces are inspiration for the style, not a layout to rebuild. The result replaces the live page only once Kyle has seen it and says so.

## Notes

- This effort carries on into building; it does not stop at decisions.
- Skills to use: grilling and domain-modeling for every decision, prototype where the look is the question.
- Keep every piece of information that the page has now. The wording may change later, so layouts must hold up when it does.
- Ask Kyle one question at a time, each with a recommendation, a reason and a picture where it helps. Kyle reads on a phone.
- The page is one static file, `wedding/index.html`, with two looks: the default ("paper") and `?theme=hacker`. No build step. The README's badge says Netlify deploys the repo, so work on the `wedding-redesign` branch and leave `master` alone.
- Always rebase, never merge.
- This repo is public. Keep guest details, contacts, budget and unreleased artwork off the branch.
- Remove `.scratch/` before this goes live, so that it isn't served with the site.

## Decisions so far

- [Which web fonts are closest to the artwork](issues/01-closest-web-fonts.md): WindSong for the script, Viaoda Libre for the capitals, EB Garamond for reading.
- [How much of the page changes](issues/02-how-much-changes.md): same page and information, new look.
- [Which piece opens the page](issues/03-which-piece-opens.md): neither. Take the style, not the cards.
- [What happens to "Oh hello there"](issues/04-oh-hello-there.md): it stays first, in the script.
- [What happens to the terminal version](issues/05-hacker-version.md): unchanged.
- [Lettering](issues/06-lettering.md): real web fonts, listed as matches.
- [Which address guests see](issues/08-guest-address.md): 171 Banker St.

## Not yet specified

- How the page changes as the date gets closer: invite wording and RSVP, and whether RSVP links out to another site.
- The picture and wording that show when the link is shared in a text.

## Out of scope

- [Clean copies of the photos](issues/07-clean-photos.md): the redesign uses the photos already on the page, not the ones from the printed pieces.

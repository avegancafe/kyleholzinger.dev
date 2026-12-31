# Wedding page in the style of the invites

Label: wayfinder:map

## Destination

The redesigned page at `/wedding/`, built and checked on phone and desktop, following the couple's save the date and wedding invite artwork. It replaces the live page only once Kyle has seen it and says so.

## Notes

- This effort carries on into building; it does not stop at decisions.
- Skills to use: grilling and domain-modeling for every decision, prototype where the look is the question.
- Ask Kyle one question at a time, each with a recommendation, a reason and a picture where it helps. Kyle reads on a phone.
- The page is one static file, `wedding/index.html`, with two looks: the default ("paper") and `?theme=hacker`. No build step. The README's badge says Netlify deploys the repo, so work on the `wedding-redesign` branch and leave `master` alone.
- Always rebase, never merge.
- This repo is public. Keep guest details, contacts, budget and unreleased artwork off the branch.
- Remove `.scratch/` before this goes live, so that it isn't served with the site.

## Decisions so far

- [Which web fonts are closest to the artwork](issues/01-closest-web-fonts.md): no free script comes close, so trace the red phrases from the artwork; Viaoda Libre is the nearest serif. Both are matches to confirm with Kyle.

## Not yet specified

- How the page changes as the date gets closer: "Save the Date" now, invite wording and RSVP later, and whether RSVP links out to another site.
- Where the easter egg and the theme switch live in the new layout.
- The picture and wording that show when the link is shared in a text.
- How photos and lettering move, if at all, on load and on scroll.

## Out of scope

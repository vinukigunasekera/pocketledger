# Agent Mistakes

- PL-3: Named a color token '--color-heading' and text size token '--text-heading', both andwered to the same 'text-heading' class. Agent caught this mistake before buildin and renamed accordingly.
- PL-3: The first whole-repo hex search filtered out the theme file with `grep -v '^./src/theme.css:'`, but grep printed paths without the `./` prefix, so nothing was filtered. The agent showed that output as proof that hex values only appear in the theme file. It wasn't, because theme.css's own matches were still in it. Re-run with `--exclude=theme.css`. Lesson: check that a filter actually removes something before presenting its output as proof. Now covered by `npm run check:hex`.

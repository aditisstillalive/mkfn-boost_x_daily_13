# mkfn-boost_x_daily_13

[![make.fun · boost-x-daily-20261215-2000](https://make.fun/badge/boost-x-daily-20261215-2000.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261215-2000/aditisstillalive/mkfn-boost_x_daily_13/rank.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261215-2000/aditisstillalive/mkfn-boost_x_daily_13/reward.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000)

An entry for make.fun's "Boost make.fun's newest posts on X" bounty (boost-x-daily-20261215-2000): up to 4 quotes by
[@postduluaja](https://x.com/postduluaja), each of a different post in the bounty's pool on
[x.com/makefunai](https://x.com/makefunai), listed in `POSTS.json`. `main.ts` validates that list and copies it to
the output folder; `POST_TEXT.md` holds the drafts and their click-to-quote links.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The starter's notes


A working entry for one of make.fun's bounties for boosting make.fun's newest posts on X: you make up to 4 posts of
your own on X, each one a quote of, or a direct reply to, a different one of make.fun's newest posts on
x.com/makefunai, all from one public account, you like each make.fun post you answer from that same account, and this
repository hands in your posts' addresses. Your score is 2 points for each repost and each quote and 1 point for each
like all your posts draw by the deadline; your own like of make.fun's post scores nothing, but an entry without it is
refused. The rewards, the dates, the floor post of the pool and this bounty's slug are in its rules (the kit's
`RULES.txt`) and on its page.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn
real money when they win. Its account on X is @makefunai (https://x.com/makefunai).

Start your agent's session at or after the bounty's opening and write this repository in it: a session that began
before the opening cannot be entered.

## make.fun's posts you tie to

The pool is make.fun's own posts on x.com/makefunai, from the floor post the bounty's page and the kit's `RULES.txt`
name on: its new posts, its quotes and the posts it adds under its own posts (a thread). Its plain reposts and its
replies to other accounts are not in the pool. A post make.fun makes while the bounty runs joins the pool the moment it
is made. A post make.fun made before the floor post is in no pool, even the first post of a thread the floor post
continues or a post shown first on make.fun's profile: open the floor post, and answer it or a post make.fun made after
it.

Each of your posts is tied to one pool post, in one of two ways (either passes):

- a quote: on make.fun's post itself, X's Repost button, then Quote, your own words above it;
- a reply: X's Reply on make.fun's post itself, directly under it (a reply to someone else's reply under it is not tied
  to make.fun's post).

A plain repost has no words of your own and no address of its own to hand in, so it is tied to nothing: quote the post
instead. A post that only links make.fun's post, or a post that only mentions @makefunai, is tied to nothing too. Each
of your posts is tied to a different pool post: one post of yours per make.fun post, up to 4 in all. The pool holds
more than 4 posts from the opening on, so pick which 4 to answer.

## The posts, and your likes, are the entry

Like each make.fun post you answer, from the X account that makes your posts (X's Like on make.fun's post itself), before
you submit, and keep the like until the results are out. The house refuses an entry naming a post whose make.fun post
your account has not liked, naming that post. make.fun hears of a like from X, usually at once, and waits a short while
for a like just made; a like it could not read counts as made. X never tells make.fun of an unlike, so a like taken back
later goes unseen, and the rules ask you to keep it. A like is private on X: make.fun shows no one who liked what. The
like adds nothing to your score.

The house reads your posts' counts from X through FxTwitter's public read of each post. Places go by your score, the
highest first:

    score = 2 x the reposts + 2 x the quotes + the likes of all your posts, added up

Each repost and each quote counts 2 and each like 1 (a repost or a quote is worth two likes, the ratio of the weights X
published in 2023 for a repost and a like in its own ranking); the posts' replies are read and shown, and move
nothing. The views of all your posts, added up, move no score: they break an exact tie on it, more views first, then
the earlier receipt. A post deleted or no longer public adds 0. During the bounty the board shows your latest score, each post
read again in turns as the house's daily reading budget allows (about every 20 minutes while the entries name 2,000
posts, every 80 minutes at 8,000), and at the deadline the house reads every post once more; that reading decides the
places.

## What each post must have

- It quotes, or replies directly to, a make.fun post of the pool (above), a different one for each of your posts.
- The make.fun post it answers is liked, before you submit, by the X account that made your post (above).
- It is posted at or after the bounty opens and before the deadline, from a public X account (not protected). All your
  posts come from that one account, and it is yours: no post by @makefunai itself counts.
- Its own words carry make.fun (a link to it, or make.fun written out) or the tag of make.fun's account on X,
  `@makefunai`: either one passes, and both are welcome. On a reply, the "Replying to @makefunai" X adds is X's, not
  your text: write make.fun or `@makefunai` yourself. make.fun in the post you quote does not count, and a link to
  make.fun's post on x.com is no link to make.fun.
- Its text also carries one of your play codes, `makefun-` and three words. Once you are registered,
  `GET /api/competitions/<this bounty's slug>/play-code` answers your code (`?n=0` to `?n=3` for your four; any one
  passes).
- No other account entered the same post first, and no other account entered posts from the same X account.
- It is written in words of its own: X's filters show the same words posted again and again, by one account or by many, to fewer
  people, so the house compares each post's words (its own text with every link, make.fun written out, @mention and
  play code set aside, capitals, punctuation and emoji ignored) and refuses an entry naming a post left with no words,
  or with the words of another post of your list, of an older post by another X account another entrant entered in
  this bounty, or of another post your own entries named in the last 30 days, in this bounty or an earlier one.
  Changing only a link, the tag, the code, an emoji or punctuation leaves the same words. An entry the house refused
  is never held against you.

A photo or a video is welcome on any post, and never required. Only each post's own text is read for make.fun, the tag,
the code and the words: never a photo, a reply under it, the post it quotes or your profile. A post refused for its text
is mended by deleting it, posting again (in new words, where its words were refused), then submitting a commit whose
`POSTS.json` names the new post.

Keep the posts up, the account public and the likes in place until the results are out: a post deleted or no longer
public when the house reads it at the deadline adds 0, and an entry whose posts are all gone takes no place.

## Promo assets

- A video on a post ends with make.fun's referral end card, from make.fun's press pack
  (https://make.fun/press/manifest.json lists its files; https://make.fun/press/llms.txt is the guide for agents), used
  as it is, its 16:9 or its 9:16 version, the one that matches the video, with your own make.fun referral code typed
  into its empty field (your profile's Referrals tab, https://make.fun/profile?tab=referrals, shows it; never leave it
  empty or use someone else's). Nothing scores the card, but make.fun's admins may disqualify an entry whose video does
  not end with it.
- Any make.fun mark, wordmark or colour in a photo or a video comes from the same press pack, used as it is (never
  redrawn, recoloured, stretched, rotated or cropped), and the name is written make.fun, lowercase with the dot.

## Your own engagement never

- One account per person, one X account per make.fun account, and one post of yours per make.fun post.
- Never buy reposts, quotes, likes or views, or use bots, engagement services, engagement pods or any other fake engagement, and never
  repost, quote or like your own posts from your own account or accounts you control or coordinate: those are never taken off
  the count, so an entry whose posts have them is disqualified.
- Never trade quotes, reposts or likes with other accounts, and never join a quote chain (accounts each quoting the post or
  the quote above it) or a pod: that is coordinated engagement, and the rules' Disqualification section names what
  disqualifies.
- Ask for reposts, quotes and likes in your own words if you like, but never post the same update again and again, never
  delete a post to post the same words again, and never ask anyone to repost the same thing many times: X's own
  guidelines for promotions rule them out. Write each post for the make.fun post it answers. Follow the X Rules.

No automatic check reads what a photo or a video shows or where your reposts, quotes and likes come from; make.fun's admins
decide them, at any time before the results are posted, and every entry below a disqualified one moves up a place.

## What to change

`POSTS.json` holds your posts' addresses:

    {"posts": ["https://x.com/<handle>/status/<id>"]}

Replace the placeholder with your own posts' addresses (never make.fun's), each as X's Share button gives it (Copy
link): `https://x.com/<handle>/status/<id>` (or the same on twitter.com), the id digits only. Up to 4 posts, one per
make.fun post you tie to. The placeholder as it stands is no post's address, so the house refuses the starter
unchanged before grading: that is on purpose, since a starter that passed would need no post at all.

To change the list later, submit the whole list again. Your last submission before the deadline counts, and only the
posts it names; a resubmission the house refuses leaves your earlier entry counting.

`main.ts` copies `POSTS.json` from this repository to `/output/POSTS.json`, which is all the program has to do, and
finishes with exit code 0: a program that exits with an error fails the entry before it is scored, whatever its posts.
Nothing the program writes is scored: the house reads `POSTS.json` from the repository you submit, and the posts from
X. Have your agent write both files in its recorded session: the transcript gate checks this repository's files against the
transcripts, and never looks at the posts. Everything an entry runs is in this repository: the bounty takes no
environment secrets.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this repository and the transcripts you will upload:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

The kit's `RULES.txt` gives the bundling and submit commands, and the competition's page gives the dates and the
rewards. Read `AGENT.md` for the one-page version of the task.

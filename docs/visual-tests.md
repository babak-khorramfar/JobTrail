# Visual tests

[`visual.e2e.ts`](../tests/e2e/visual.e2e.ts) takes a picture of home, new
application and detail at 390px and 1280px, and compares each one with an
approved image. It fails when they differ, so a reviewer sees layout changes
before merge.

The approved images are in `tests/e2e/visual.e2e.ts-snapshots/`. They come from
Linux because JobTrail CI runs there, and text looks different on each system.
The test uses fake records, fixed dates and Public Sans on every screen. It does
not notice when a screen uses another font.

## Compare on your computer

On macOS and Windows the test is skipped until you make your own images. Git
ignores them. Make them before you change a screen:

```bash
npm run test:e2e -- visual --update-snapshots
```

Change the screen, then compare:

```bash
npm run test:e2e -- visual
```

If a screen differs, `test-results/` has its expected, actual and diff images.
Changed areas are red in the diff. Delete your images when you finish. Otherwise
`npm run check` keeps comparing against them:

```bash
git clean -fX tests/e2e
```

On Linux the test always compares with the approved images. If only small
details of text or arrows differ, trust the result from JobTrail CI.

## When JobTrail CI fails

Download the `test-results` file from the failed run's summary page, or run this
with the run's number:

```bash
gh run download <run-id> --name test-results --dir ci-images
```

If you did not mean to change the screen, fix the code. Do not update the image.

## Approve a new image

A person looks at every new image before it is committed. Never add
`--update-snapshots` to a script or to CI, and never update an image only to make
a check pass.

1. Check that the change follows an approved screen in the
   [design guide](design-system.md) or a design approved on the issue.
2. Compare the expected, actual and diff images from CI. Every red area must
   belong to your change.
3. Copy each `<name>-actual.png` from CI over
   `tests/e2e/visual.e2e.ts-snapshots/<name>-linux.png`. Do not commit images
   made on another computer. Delete `ci-images/`.
4. Show the old and new image in the pull request and say why it changed. The
   code owner approves the images with the code.

A Playwright update can change how text is drawn. Review those images the same way.

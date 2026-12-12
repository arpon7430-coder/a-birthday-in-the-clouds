<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Birthday page sections live in src/components/birthday/; memory book page photos are set in the PAGE_IMAGES array in MemoryBook.tsx (why: one place to drop in images later).
- Website image binaries live in src/assets/images/ and are imported directly through Vite; keep the favicon in public/ so standalone repository builds do not depend on hosted image metadata.
- WishWriter renders a fixed birthday greeting rather than calling the AI wish server function, so viewing the wish needs no form submission or AI service.
- SofaOpening owns the illustrated pre-curtain scene; CurtainIntro controls its timed stages so the existing countdown and main page stay unchanged.
- GiftReveal owns the click-to-open collage section before BalloonFinale, keeping its reveal state independent of the existing birthday animations.
- Keep book captions in PAGE_CAPTIONS alongside PAGE_IMAGES so each photo has one editable caption in page order.
- Replay remounts the birthday experience from the index route so all scene, book, and gift states reset together.
- Gate the opening controls with useOpeningImages and choose book instructions via useTouchDevice so loading and input capability stay separate from the timed scenes.

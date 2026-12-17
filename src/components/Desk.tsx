function Books() {
  return (
    <g strokeWidth="4.6" transform="translate(72 22) scale(.94)">
      <g transform="rotate(-3 611 382)">
        <path d="M553 341h139l5 7v31H551q-15-23 2-38Z" fill="#fff2d8" />
        <path d="M701 341H555q-22 16-3 38h149" stroke="#53416a" strokeWidth="10" />
        <path d="M701 341H555q-22 16-3 38h149" stroke="#8c75ce" strokeWidth="4" />
        <path d="M608 357h83m-131 9h50" stroke="#dda591" strokeWidth="2.3" />
        <path d="M631 361l4 27 9-7 9 5-4-25" fill="#ffb869" strokeWidth="2.8" />
      </g>
      <path d="M550 302h114q20 14 4 37H550q9-20 0-37Z" fill="#fff5db" />
      <path d="M546 302h119q19 14 3 37H546" strokeWidth="10" />
      <path d="M546 302h119q19 14 3 37H546" stroke="#ff957a" strokeWidth="4" />
      <path d="M559 318h34m20 5h48" stroke="#f3c4a7" strokeWidth="2.3" />
      <g className="leaves" fill="#76b69d">
        <path d="M609 238Q542 222 550 162Q604 164 609 238Z" />
        <path d="M610 240Q565 173 616 119Q658 173 610 240Z" fill="#9bceb1" />
        <path d="M608 240Q620 169 684 177Q676 233 608 240Z" />
        <path d="M610 238l5-87m-7 87-39-50m45 49q21-30 45-42" fill="none" stroke="#44625e" strokeWidth="3.3" />
      </g>
      <path d="M568 240h88l-10 50q-1 7-9 7h-49q-8 0-9-8Z" fill="#fff9e8" />
      <path d="M645 248h8l-9 41q-1 6-9 6h-45q-6 0-8-7h45q8 0 10-7Z" fill="#f3c7ac" stroke="none" />
      <rect x="562" y="226" width="98" height="19" rx="6" fill="#fff9e8" />
    </g>
  )
}

function Coffee() {
  return (
    <g transform="translate(20 8)" strokeWidth="4.6">
      <path className="steam" stroke="#fffaf3" strokeWidth="7" d="M68 286c18-21-19-25 2-53m23 49c10-12-10-16 0-29" />
      <path fill="#ffc977" d="M53 317C-6 291 5 371 53 361v-11c-33 2-36-43 0-19Z" />
      <path fill="#ffdb91" d="M41 313q-1-6 6-6h70q6 0 5 6l-6 54q-2 15-16 15H65q-14 0-17-15Z" />
      <path fill="#ffb16d" stroke="none" d="M108 310h11l-5 53q-2 17-14 17H65q-10 0-13-10H89q15 0 16-16Z" />
      <path d="M53 320l3 27m1 9v1" stroke="#fff8ca" strokeWidth="6" />
      <path d="M83 342C73 332 64 345 83 357C101 344 93 333 83 342" stroke="none" fill="#fff8e5" />
    </g>
  )
}

export function Desk() {
  return (
    <>
      <defs>
        <linearGradient id="laptop" x2=".4" y2="1">
          <stop stopColor="#e6ddff" />
          <stop offset=".6" stopColor="#beadfb" />
          <stop offset="1" stopColor="#ad9aed" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--desk-surface)" />
          <stop offset="1" stopColor="var(--desk-edge)" />
        </linearGradient>
      </defs>
      <path d="M-295 695C-58 562-184 420 47 374Q284 317 1080 345L2600 388V870H-295Z" fill="url(#wood)" stroke="none" />
      <path d="M-295 695C-58 562-184 420 47 374Q284 317 1080 345L2600 388" stroke="var(--desk-line)" strokeWidth="5" />
      <g stroke="none" fill="var(--desk-shadow)">
        <ellipse cx="395" cy="387" rx="342" ry="16" />
        <ellipse cx="91" cy="390" rx="82" ry="8" />
        <ellipse cx="390" cy="397" rx="217" ry="14" />
      </g>
      <g stroke="var(--desk-line)" strokeWidth="3.8" opacity=".61">
        <path d="M48 419h159m22 0h35m366-8h34m18 0h88m-314 27h154M130 448h40" />
      </g>
      <Coffee />
      <Books />
      <g strokeWidth="4.8">
        <path d="M446 388q0-35 36-35t35 35Z" fill="#e9dfff" />
        <path d="M486 357q10 9 8 19" strokeWidth="3.6" />
        <path d="M420 355C426 307 490 323 487 357Q483 375 431 367Z" fill="#ffedcb" />
        <path d="M449 365l2-11m14 10 2-11" strokeWidth="3" />
        <path d="M191 385H502q9 0 9 7t-9 8H207Z" fill="#8877cd" />
        <path d="M143 248q-5-18 14-18h213q14 0 18 16l36 153H191q-13 0-15-14Z" fill="url(#laptop)" />
        <path d="M152 245q0-6 7-6h205q11 0 13 10l32 137" stroke="#f8f3ff" strokeWidth="4" />
        <path d="M442 392h33" stroke="#d0c2fc" strokeWidth="3.4" />
      </g>
      <g transform="translate(239 279) skewX(11) scale(3.1)" fill="#fffaf1" stroke="none">
        <ellipse cx="4" cy="10" rx="2.2" ry="3.2" transform="rotate(-26 4 10)" />
        <ellipse cx="9" cy="6" rx="2.25" ry="3.35" />
        <ellipse cx="15" cy="6" rx="2.25" ry="3.35" />
        <ellipse cx="20" cy="10" rx="2.2" ry="3.2" transform="rotate(26 20 10)" />
        <path d="M5 18C5 15 9 10 12 10S19 15 19 18C19 23 14 20 12 20S5 23 5 18Z" />
      </g>
    </>
  )
}

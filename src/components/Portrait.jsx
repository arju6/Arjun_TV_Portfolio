const photo = import.meta.env.BASE_URL + 'profile.jpg'

// Coordinates follow the original 770 × 1155 photograph. Keep the source intact.
export default function Portrait() {
  return (
    <div className="portrait">
      <svg viewBox="0 0 770 1155" role="img" aria-label="Arjun T V smiling in sunglasses and a blazer">
        <defs>
          <clipPath id="silhouette">
            <path d="M131 1155 146 1073 148 1040 150 1022Q146 955 152 886L156 816Q159 759 185 747
              L225 725 273 702 305 681 330 632 327 593Q300 566 288 518
              Q273 520 269 505L263 484Q260 471 276 475L272 452 272 444 267 428
              Q253 370 279 332L286 324 284 323 292 316 289 315 299 307 304 306
              Q314 306 323 297L322 300 338 290 336 294 349 288 347 291 355 287
              Q369 292 379 286L377 289 389 285 395 291 402 289 410 295 408 292
              Q419 302 431 308L429 305Q447 310 465 336Q478 352 474 383
              L476 421 472 453Q480 449 490 459Q497 471 486 503
              Q485 517 472 522L469 545 471 582 479 586Q498 613 527 629L607 656 682 674
              Q708 681 722 706L756 790 770 821V1155Z" />
          </clipPath>
          <clipPath id="mobile-crop">
            <circle cx="385" cy="584" r="315" />
            <rect x="245" y="225" width="260" height="350" />
          </clipPath>
        </defs>
        <circle className="desktop-sun" cx="410" cy="628" r="292" fill="var(--sun)" />
        <circle className="mobile-sun" cx="385" cy="584" r="315" fill="var(--sun)" />
        <g className="portrait-crop">
          <image href={photo} width="770" height="1155" clipPath="url(#silhouette)" />
        </g>
        <g className="rays" fill="var(--accent)" transform="translate(113 82) scale(.8)">
          <path d="M484 282q-6 -1 1 -26l13 -45c5 -13 16 -7 12 5l-19 56q-3 11 -7 10"/>
          <path d="M512 299q-4 -4 10 -18l44 -45c10 -9 19 1 9 10l-51 47q-10 9 -12 6"/>
          <path d="M539 320q-1 -4 13 -10l41 -15c14 -4 15 10 4 12l-46 13q-11 3 -12 0"/>
        </g>
      </svg>
    </div>
  )
}

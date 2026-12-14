export function HeroAtmosphere() {
  return (
    <div className="hero-atmosphere" aria-hidden="true">
      <svg className="atmosphere-ribbon" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id="ribbon-a" x1="300" y1="620" x2="1320" y2="160" gradientUnits="userSpaceOnUse"><stop stopColor="#b8b0a7" stopOpacity=".38"/><stop offset=".35" stopColor="#fffdfa" stopOpacity=".88"/><stop offset=".72" stopColor="#ff8a43" stopOpacity=".72"/><stop offset="1" stopColor="#fff5e9" stopOpacity=".28"/></linearGradient>
          <linearGradient id="ribbon-b" x1="250" y1="840" x2="1260" y2="280" gradientUnits="userSpaceOnUse"><stop stopColor="#d6c9bc" stopOpacity=".46"/><stop offset=".48" stopColor="#fffdf9" stopOpacity=".83"/><stop offset=".77" stopColor="#f3a978" stopOpacity=".28"/><stop offset="1" stopColor="#fffdf9" stopOpacity=".12"/></linearGradient>
        </defs>
        <path d="M-100 718C100 481 365 253 763 158c222-53 411-165 570-108 150 54 151 190 35 283-120 96-277 111-423 185-181 92-314 265-552 273C200 798 31 678-100 718Z" fill="url(#ribbon-a)" stroke="#fffefa" strokeOpacity=".8" strokeWidth="2"/>
        <path d="M18 902c47-187 97-365 296-438 197-73 389 54 602 49 240-5 396-169 626-176 153-5 234 64 166 171-65 101-259 149-441 223-244 99-387 199-638 199-202 0-387-77-611-28Z" fill="url(#ribbon-b)" stroke="#fffefa" strokeOpacity=".74" strokeWidth="1.5"/>
        <path d="M-60 826C123 590 341 378 714 260c265-84 453-143 592-149 115-5 198 30 242 77" stroke="#fff" strokeOpacity=".52" strokeWidth="2"/>
        <path d="M117 909c23-166 94-322 267-376 171-54 336 50 537 39 252-14 467-160 669-164" stroke="#e9a47b" strokeOpacity=".24" strokeWidth="1"/>
      </svg>
      <svg className="atmosphere-guides" viewBox="0 0 1600 900" preserveAspectRatio="none" fill="none">
        <g stroke="#6e6964" strokeOpacity=".17" strokeWidth="1">
          <path d="M67 198v178M24 238h233M24 279h233M24 320h233M68 197v178M112 197v178M156 197v178M200 106v270"/>
          <path d="M1278 637v217M1232 676h342M1232 722h342M1232 768h342M1232 814h342M1324 637v217M1370 637v217M1416 637v217M1462 637v217M1508 637v217"/>
          <path d="M204 105v122M1433 278v48M1433 326h45"/>
        </g>
        <g fill="#f65e0b"><rect x="196" y="218" width="7" height="7"/><rect x="1370" y="714" width="6" height="6"/><rect x="211" y="439" width="6" height="6"/></g>
        <g stroke="#201f1d" strokeOpacity=".74"><path d="M447 201v20m-10-10h20M1155 765v20m-10-10h20"/></g>
        <path d="M214 441c45-106 112-152 200-147m1017 4c89 2 118 65 93 131-18 50-54 81-92 103" stroke="#78716a" strokeOpacity=".48" strokeDasharray="5 7"/>
      </svg>
    </div>
  )
}

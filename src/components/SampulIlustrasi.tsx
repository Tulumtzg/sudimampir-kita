/**
 * Ilustrasi sampul beranda: lanskap Sudimampir yang dirancang khusus untuk
 * Kanal Tajug. Bukan foto dokumentasi; foto warga akan menggantikannya begitu
 * tersedia di data artikel unggulan.
 */
export function SampulIlustrasi() {
  return (
    <svg
      className="sampul__svg"
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Ilustrasi lanskap Sudimampir dengan atap tajug, sawah, dan matahari terakota"
    >
      <rect width="800" height="1000" fill="#E9E1D2" />
      <circle cx="572" cy="246" r="152" fill="#C76B48" />

      {/* Bukit jauh */}
      <path d="M0 452C122 392 244 400 372 438C512 478 638 398 800 424V620H0Z" fill="#A8B6A5" />
      <path d="M0 512C168 458 318 492 462 520C614 550 712 500 800 512V640H0Z" fill="#708C78" />

      {/* Burung */}
      <g fill="none" stroke="#183B32" strokeWidth="3" strokeLinecap="round">
        <path d="M472 168q13-12 25 0q12-12 25 0" />
        <path d="M542 214q9-8 17 0q8-8 17 0" />
        <path d="M412 238q8-7 15 0q7-7 15 0" />
      </g>

      {/* Tajug */}
      <g transform="translate(54 332)">
        <path d="M118 26 154 82H82Z" fill="#183B32" />
        <path d="M118 82 200 164H36Z" fill="#183B32" />
        <path d="M118 164 282 272H-46Z" fill="#183B32" />
        <path d="M84 82h68M38 164h160" stroke="#E9E1D2" strokeWidth="3" />
        <rect x="76" y="272" width="84" height="70" fill="#F4F0E7" />
        <path d="M102 342V300a16 16 0 0 1 32 0v42Z" fill="#183B32" />
        <rect x="72" y="342" width="92" height="12" fill="#F4F0E7" />
        <rect x="70" y="354" width="96" height="10" fill="#183B32" opacity=".45" />
      </g>

      {/* Rumah warga dan pohon kelapa */}
      <g fill="#183B32">
        <path d="M476 590 540 548 604 590V640H476Z" />
        <rect x="512" y="602" width="26" height="38" fill="#E9E1D2" />
        <path d="M616 614 668 580 720 614V648H616Z" />
        <path d="M684 648c4-64 4-116-8-176" fill="none" stroke="#183B32" strokeWidth="9" strokeLinecap="round" />
        <g fill="none" stroke="#183B32" strokeWidth="7" strokeLinecap="round">
          <path d="M676 472c-34-18-58-12-76 6" />
          <path d="M676 472c-28-32-56-36-84-28" />
          <path d="M676 472c12-34 38-50 70-48" />
          <path d="M676 472c34-14 62-6 82 14" />
          <path d="M676 472c2-28 12-48 32-64" />
        </g>
      </g>

      {/* Hamparan sawah */}
      <path d="M0 640C200 616 500 656 800 626V770H0Z" fill="#2F5D50" />
      <path d="M0 716C164 690 332 738 510 712C634 694 724 718 800 704V842H0Z" fill="#183B32" />
      <path d="M0 812C196 778 408 830 612 800C696 788 756 798 800 792V1000H0Z" fill="#102A24" />

      {/* Garis sawah */}
      <g fill="none" stroke="#E9E1D2" strokeLinecap="round">
        <path d="M0 682C164 660 336 704 520 680C640 664 734 686 800 674" strokeWidth="2.5" opacity=".32" />
        <path d="M0 754C182 728 364 772 540 748C658 732 742 754 800 744" strokeWidth="2.5" opacity=".22" />
        <path d="M0 862C220 832 430 878 640 848C712 838 762 844 800 840" strokeWidth="2.5" opacity=".16" />
        <path d="M0 922C198 900 452 940 800 904" strokeWidth="2" opacity=".12" />
      </g>

      {/* Bulir padi di kanan bawah */}
      <g stroke="#C76B48" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M700 1000C694 924 708 872 738 806" />
        <path d="M714 900c22-10 36-28 42-52" />
        <path d="M704 866c20-8 34-24 42-46" />
        <path d="M726 934c22-8 36-24 42-46" />
        <path d="M700 936c-18-10-30-26-36-46" />
        <path d="M712 872c-16-10-26-24-30-42" />
      </g>
    </svg>
  )
}

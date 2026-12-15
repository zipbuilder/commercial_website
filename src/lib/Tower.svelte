<script lang="ts">
  let { floor }: { floor: number } = $props()
  const levels = Array.from({ length: 14 }, (_, i) => i + 1)
  const y = $derived(95 + (14 - floor) * 17)
</script>

<svg viewBox="0 0 320 365" width="320" height="365" aria-hidden="true">
  <defs>
    <linearGradient id="glazing" x1="0" x2="1" y1="0" y2="1">
      <stop stop-color="#a5bfd0"/>
      <stop offset=".46" stop-color="#e3eef6"/>
      <stop offset=".5" stop-color="#c1d5e4"/>
      <stop offset="1" stop-color="#8ca9c2"/>
    </linearGradient>
    <g id="windows">
      {#each [2, 22, 42, 62, 82] as x}
        <rect {x} y="2" width="16" height="13" fill="url(#glazing)"/>
        <path d={`M${x} 15V2h16m-8 0v13`} fill="none" stroke="#68849e" stroke-width="1"/>
      {/each}
      <path d="M0 14h100v3H0Z" fill="#9fb3c6"/>
      <path d="M0 15h100" stroke="#f7fbff" stroke-width="2"/>
    </g>
    <g id="penthouse" stroke="#849bb0" stroke-width=".7">
      <path d="M0 0 42-14 70-4 28 10Z" fill="#fff"/>
      <path d="M0 0 28 10v15L0 15Z" fill="#96acbe"/>
      <path d="m28 10 42-14v15L28 25Z" fill="#e6eef6"/>
      <path d="M34 19v-7l12-4v7Zm17-5V7l13-4v7Z" fill="#758fa6"/>
    </g>
  </defs>

  {#each levels as level}
    <g transform={`translate(0 ${95 + (14 - level) * 17})`}>
      <g transform="matrix(1 .35 0 1 32 -35)">
        <rect width="100" height="17" fill="#d4e0e9"/>
        <use href="#windows"/>
        <rect width="100" height="17" fill="#183a5a" opacity=".33"/>
        <path d="M20 0v17m60-17v17" stroke="#617e94" stroke-width="3"/>
      </g>
      <g transform="matrix(1.1 -.35 0 1 132 0)">
        <rect width="100" height="17" fill="#fff"/>
        <use href="#windows"/>
        <path d="M20 0v17m60-17v17" stroke="white" stroke-width="3"/>
      </g>
      {#if level === floor}
        <path d="M32-35 132 0v17L32-18Z" fill="#d33c0c" opacity=".94"/>
        <path d="M132 0 242-35v17L132 17Z" fill="#ff712d" opacity=".86"/>
        <path d="M32-35 132 0l110-35M32-18 132 17l110-35" fill="none" stroke="#ff5a17" stroke-width="2"/>
      {/if}
    </g>
  {/each}
  <g stroke="#8399aa" stroke-width="1">
    <path d="M32 60 142 25 242 60 132 95Z" fill="#fff"/>
    <path d="M42 60 142 29 232 60 132 91Z" fill="#cfdee9"/>
    <path d="M42 60 142 29 232 60 220 60 142 34 53 63Z" fill="#b1c5d5" stroke="none"/>
  </g>
  <use href="#penthouse" x="103" y="43"/>
  <use href="#penthouse" transform="translate(77 57) scale(.6)"/>
  <path d="M142 31V8m-5 22V15" stroke="#667e96" stroke-width="1.4"/>
  <g transform={`translate(208 ${y - 16})`}>
    <circle r="4" fill="#fff" stroke="#bd3a05" stroke-width="2"/>
    <path d="M4 0h44" stroke="#b83906" stroke-width="1.5"/>
    <rect x="48" y="-13" width="48" height="26" rx="6" fill="#192332"/>
    <text x="72" y="5" fill="#fff" font-size="14" text-anchor="middle">F{floor}</text>
  </g>
</svg>

<style>
  svg {
    position: absolute;
    top: 4px;
    left: 50%;
    transform: translateX(-50%);
    width: min(100%, 340px);
    height: auto;
  }
</style>

<template>
<div v-pre id="splashScreen">
<svg aria-hidden="true" focusable="false" style="width:0;height:0;position:absolute;">
<lineargradient id="icon-gradient" x1="0%" x2="100%" y1="0%" y2="100%">
<stop offset="0%" stop-color="#00d2ff"></stop>
<stop offset="100%" stop-color="#a100ff"></stop>
</lineargradient>
</svg>
<div class="splash-container">

<div class="splash-ambient-blob splash-blob-1"></div>
<div class="splash-ambient-blob splash-blob-2"></div>
<div id="particles-container"></div>

<div class="splash-floating-icon-wrapper splash-icon-1">
<svg class="splash-svg-icon" viewbox="0 0 24 24">
<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path>
</svg>
</div>
<div class="splash-floating-icon-wrapper splash-icon-2">
<svg class="splash-svg-icon" viewbox="0 0 24 24">
<path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path>
</svg>
</div>
<div class="splash-floating-icon-wrapper splash-icon-3">
<svg class="splash-svg-icon" viewbox="0 0 24 24">
<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"></path>
</svg>
</div>
<div class="splash-floating-icon-wrapper splash-icon-4">
<svg class="splash-svg-icon" viewbox="0 0 24 24">
<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path>
</svg>
</div>

<div class="splash-brand-content">
<div class="splash-logo-wrapper">
<div class="splash-logo-glow"></div>
<div class="splash-logo-box">
<img alt="DigiNexa Logo" class="splash-official-logo" src="/diginexa-logo.jpg"/>
</div>
</div>
<h1 class="splash-brand-name">
<span class="splash-text-dark">Digi</span><span class="splash-text-gradient">Nexa</span>
</h1>
<div class="splash-store-label">
<span class="splash-text-gradient">MARKETPLACE</span>
</div>
<p class="splash-subtitle">Buy • Sell • Grow</p>
</div>

<div class="splash-loading-section">
<svg class="splash-loading-icon" viewbox="0 0 24 24">
<path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"></path>
</svg>
<div class="splash-loading-text">CONNECTING<span class="splash-dots"></span></div>
<div class="splash-progress-bar-container">
<div class="splash-progress-bar-fill" id="progressFill"></div>
</div>
</div>
</div>
</div>
</template>

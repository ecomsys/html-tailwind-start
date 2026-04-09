import '@/css/main.css'

// Базовые скрипты для автомастабирования и больших экранов с dpr
import initAutoRem from './utils/autorem';
const { scaleFactor, destroy } = initAutoRem({
  baseSiteWidth: 1536,
  baseFontSize: 16
});

import { initViewport } from "@/js/utils/viewport";
initViewport({
  breakpoint: 1536,
  designWidth: 1536
});

/*======================================================================================================================
Основной js
========================================================================================================================*/
document.addEventListener('DOMContentLoaded', () => {
    console.log('Start to write js here !');
})

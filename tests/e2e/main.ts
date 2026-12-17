import { createApp } from 'vue';

import Demo from '../../examples/BasicDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const demo = new URLSearchParams(window.location.search).get('demo');

createApp(demo === 'coverage' ? CoverageDemo : Demo).mount('#app');

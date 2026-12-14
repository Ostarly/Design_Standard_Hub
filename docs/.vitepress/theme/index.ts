import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import VariantGallery from './components/VariantGallery.vue';
import ReferenceViewer from './components/ReferenceViewer.vue';
import VariantMeta from './components/VariantMeta.vue';
import Dashboard from './components/Dashboard.vue';
import DesignLibrary from './components/DesignLibrary.vue';
import ImportInstructionsShare from './components/ImportInstructionsShare.vue';
import AgentSetupShare from './components/AgentSetupShare.vue';
import ApplyInstructionsShare from './components/ApplyInstructionsShare.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('VariantGallery', VariantGallery);
    app.component('ReferenceViewer', ReferenceViewer);
    app.component('VariantMeta', VariantMeta);
    app.component('Dashboard', Dashboard);
    app.component('DesignLibrary', DesignLibrary);
    app.component('ImportInstructionsShare', ImportInstructionsShare);
    app.component('AgentSetupShare', AgentSetupShare);
    app.component('ApplyInstructionsShare', ApplyInstructionsShare);
  }
} satisfies Theme;

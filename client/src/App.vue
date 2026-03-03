<template>
  <div id="app" class="container-fluid">
    <DashboardView />
  </div>
</template>

<script>
import DashboardView from '@/components/DashboardView.vue';

export default {
  name: 'App',
  components: {
    DashboardView
  }
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}
</style>

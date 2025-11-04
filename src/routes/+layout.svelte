<script lang="ts">
  import "../app.css";
  import { ModalErrorAPI, Loading, NotiSuccess } from "$lib";
  import { onMount } from "svelte";

  let { children } = $props();
  
  onMount(() => {
    const loader = document.getElementById('initial-loader');
    if (loader) loader.classList.add('hidden');
  });
</script>

{@render children()}

<ModalErrorAPI />
<Loading />
<NotiSuccess />

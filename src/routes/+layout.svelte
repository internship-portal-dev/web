<script lang="ts">
  import "../app.css";
  import { AT, ModalErrorAPI, Loading, NotiSuccess } from "$lib";
  import { onMount } from "svelte";

  let { children, data } = $props();
  $effect(() =>  AT.set(data.at || null));
  
  onMount(() => {
    const loader = document.getElementById('initial-loader');
    if (loader) loader.classList.add('hidden');
  });
</script>

{@render children()}

<ModalErrorAPI />
<Loading />
<NotiSuccess />

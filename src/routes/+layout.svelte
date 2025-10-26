<script lang="ts">
    import "../app.css";
    import { AT,ModalErrorAPI, Loading, NotiSuccess  } from "$lib";
    import { goto } from "$app/navigation";
    import { onMount } from "svelte";

    let { children, data } = $props();
    $effect(() => {
        AT.set(data.at || null);
    });
    
</script>

{@render children()}

<ModalErrorAPI />
<Loading/>
<NotiSuccess/>

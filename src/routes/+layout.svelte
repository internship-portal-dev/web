<script lang="ts">
    import "../app.css";
    import { AT } from "$lib";
    import { goto } from "$app/navigation";
    import { onMount } from "svelte";

    let { children, data } = $props();
    $effect(() => {
        AT.set(data.at);
    });
    
</script>

{@render children()}

<script lang="ts">
   import {isLoading} from "$lib"
</script>

<div class="fixed inset-0 flex items-center justify-center z-50" hidden={!$isLoading}>
  <div class="flex gap-4">
    <span class="loading loading-spinner text-primary"></span>
    <span class="loading loading-spinner text-secondary"></span>
    <span class="loading loading-spinner text-accent"></span>
    <span class="loading loading-spinner text-neutral"></span>
    <span class="loading loading-spinner text-info"></span>
    <span class="loading loading-spinner text-success"></span>
    <span class="loading loading-spinner text-warning"></span>
    <span class="loading loading-spinner text-error"></span>
  </div>
</div>

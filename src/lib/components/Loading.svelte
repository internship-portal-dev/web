<script lang="ts">
  import { isLoading } from "$lib";
  
  let loadingDialog: HTMLDialogElement;
  
  $effect(() => {
    if ($isLoading && loadingDialog) {
      loadingDialog.showModal();
    } else if (!$isLoading && loadingDialog) {
      loadingDialog.close();
    }
  });
</script>

<dialog bind:this={loadingDialog} class="modal modal-backdrop-none !bg-transparent">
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
</dialog>

<script lang="ts">
  import { apiErrorMessStore } from "$lib";

  $effect(() => {
    if ($apiErrorMessStore?.mess) {
      const modal = document.getElementById(
        "modalAPIError",
      ) as HTMLDialogElement;
      modal.showModal();
    }
  });
</script>

{#if $apiErrorMessStore?.mess}
  <dialog id="modalAPIError" class="modal">
    <div class="modal-box">
      <h3 class="text-lg font-bold">{$apiErrorMessStore?.mess}</h3>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Đã hiểu</button>
        </form>
      </div>
    </div>
  </dialog>
{/if}

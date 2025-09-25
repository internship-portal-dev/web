<script lang="ts">
    import { apiErrorMessStore } from "$lib";
  
    let dialogElement: HTMLDialogElement | null = null;
    
    $effect(()=>{
        if($apiErrorMessStore && dialogElement){
            dialogElement.showModal();
        }
    })
  </script>
  
  <dialog id="modalAPIError" class="modal" bind:this={dialogElement}>
    <div class="modal-box">
      <h3 class="text-lg font-bold">Hello!</h3>
      <p class="py-4">{$apiErrorMessStore?.mess}</p>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Đã hiểu</button>
        </form>
      </div>
    </div>
  </dialog>
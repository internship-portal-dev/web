<script lang="ts">
    import { isModalConfirmOpen } from "$lib";

    export let title: string | null = null;
</script>

{#if $isModalConfirmOpen}
    <dialog id="my_modal_1" class="modal">
    <div class="modal-box">
        <h3 class="text-lg font-bold">{title}</h3>
        <div class="modal-action">
            <button class="btn btn-primary">Xác nhận</button>
            <form method="dialog">
                <button class="btn">Hủy</button>
            </form>
        </div>
    </div>
</dialog>
{/if}

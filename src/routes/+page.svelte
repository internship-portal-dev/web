<script lang="ts">
    import axios from "axios";
    import { apiSuccessFalse, baseCallAPI } from "$lib";
    import { type BaseResponse, AT } from "$lib";
    import { invalidateAll } from '$app/navigation';

    let {data} = $props();

    let accountCode = $state("");
    let pass = $state("");
    
    let isFormValid = $derived(accountCode.trim() !== "" && pass.trim() !== "");
    
    const handleLogin = async () => {
            const response = await baseCallAPI.post<BaseResponse>("auth/login", {accountCode,pass});
            if (response.data.success) await invalidateAll();
            apiSuccessFalse.set(response.data.message)
        };

</script>

<div class="flex items-center justify-center min-h-screen">
    <div class="flex flex-col gap-4 w-full max-w-sm">
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        <label class="floating-label w-full">
            <span>Tên đăng nhập</span>
            <input
                type="text"
                placeholder="Tên đăng nhập"
                class="input input-md w-full"
                bind:value={accountCode}
            />
        </label>
        <label class="floating-label w-full">
            <span>Mật khẩu</span>
            <input
                type="password"
                placeholder="Mật khẩu"
                class="input input-md w-full"
                bind:value={pass}
            />
        </label>
            <button class="btn btn-primary" disabled={!isFormValid} onclick={handleLogin}>Đăng nhập</button>
    </div>
</div>

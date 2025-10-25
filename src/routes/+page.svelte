<script lang="ts">
    import axios from "axios";
    import { baseCallAPI } from "$lib";
    import { type BaseResponse, AT } from "$lib";
    import { invalidateAll } from '$app/navigation';

    let {data} = $props();

    let accountCode = $state("");
    let pass = $state("");
    let loginResponse = $state<BaseResponse | null> (null)
    
    let isFormValid = $derived(accountCode.trim() !== "" && pass.trim() !== "");
    
    const apiLogin = async () => {
        try {
            const response = await baseCallAPI.post<BaseResponse>("auth/login", {accountCode,pass});
            if (response.data.success) {
                await invalidateAll();
            }
            loginResponse = response.data
        } catch (err) {}
    };

</script>

<div class="flex items-center justify-center min-h-screen">
    <div class="flex flex-col gap-4 w-full max-w-sm">
        <p class="text-center text-error">{loginResponse?.message}</p>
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
            <button class="btn btn-primary" disabled={!isFormValid} onclick={apiLogin}>Đăng nhập</button>
    </div>
</div>

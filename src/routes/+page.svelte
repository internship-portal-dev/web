<script lang="ts">
    import axios from "axios";
    import { apiSuccessFalse, clientAPI } from "$lib";
    import { type BaseResponse, AT } from "$lib";
    import { invalidateAll, goto } from '$app/navigation';

    let {data} = $props();

    let accountCode = $state("");
    let pass = $state("");
    
    let isFormValid = $derived(accountCode.trim() !== "" && pass.trim() !== "");
    
    const roleRoutes: Record<string, string> = {
        'admin': '/admin',
        'donvi': '/don-vi',
        'khoa': '/khoa',
        'sinhvien': '/sinh-vien'
    };
    
    const handleLogin = async () => {
            const response = await clientAPI.post<BaseResponse>("auth/login", {accountCode,pass});
            if (response.data.success) {
                await invalidateAll();
            
                await new Promise(resolve => setTimeout(resolve, 0));
                
                const role = data.role;
                const targetRoute = role ? roleRoutes[role] || '/' : '/';
                goto(targetRoute);
            } else {
                apiSuccessFalse.set(response.data.message);
            }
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

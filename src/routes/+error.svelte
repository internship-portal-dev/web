<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	
	$: errorStatus = $page.status;
	$: errorMessage = $page.error?.message;
	
	function goHome() {
		goto('/');
	}
</script>

<div class="hero min-h-screen bg-base-200">
	<div class="hero-content text-center">
		<div class="max-w-md">
			<!-- Icon/Emoji dựa trên error type -->
			{#if errorStatus === 403}
				<div class="text-9xl mb-4">🔒</div>
			{:else if errorStatus === 404}
				<div class="text-9xl mb-4">🔍</div>
			{:else if errorStatus >= 500}
				<div class="text-9xl mb-4">⚠️</div>
			{:else}
				<h1 class="text-9xl font-bold text-error">{errorStatus}</h1>
			{/if}
			
			<!-- Title -->
			<h2 class="text-3xl font-bold mb-4">
				{#if errorStatus === 401}
					Chưa đăng nhập
				{:else if errorStatus === 403}
					Không có quyền truy cập
				{:else if errorStatus === 404}
					Không tìm thấy
				{:else if errorStatus >= 500}
					Lỗi máy chủ
				{:else}
					Có lỗi xảy ra
				{/if}
			</h2>
			
			<!-- Description -->
			<p class="pb-6 text-base opacity-70">
				{#if errorStatus === 401}
					Vui lòng đăng nhập để tiếp tục.
				{:else if errorStatus === 403}
					Bạn không có quyền truy cập trang này. Vui lòng đăng nhập với tài khoản có quyền phù hợp.
				{:else if errorStatus === 404}
					Trang bạn đang tìm không tồn tại hoặc đã bị xóa.
				{:else if errorStatus >= 500}
					Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau.
				{:else}
					{errorMessage || 'Đã xảy ra lỗi không xác định.'}
				{/if}
			</p>
			
			<!-- Error message nếu có -->
			{#if errorMessage && errorStatus !== 401 && errorStatus !== 403 && errorStatus !== 404}
				<p class="text-sm text-gray-600 mb-4 p-3 bg-base-300 rounded-lg">
					{errorMessage}
				</p>
			{/if}
			
			<!-- Actions -->
			<div class="flex gap-4 justify-center">
				<button onclick={goHome} class="btn btn-ghost">
					<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
					</svg>
					Quay lại trang chủ
				</button>
			</div>
		</div>
	</div>
</div>

<script lang="ts">
  import {apiSuccessTrue} from '$lib'

  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  $effect(() => {
    if ($apiSuccessTrue) {
      if (timeoutId) clearTimeout(timeoutId);
      
      timeoutId = setTimeout(() => {
        apiSuccessTrue.set("");
      }, 3000);
    }
  });
</script>

{#if $apiSuccessTrue}
  <div class="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none">
    <div role="alert" class="alert alert-success pointer-events-auto shadow-lg max-w-md">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6 shrink-0 stroke-current"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>{$apiSuccessTrue}</span>
    </div>
  </div>
{/if}

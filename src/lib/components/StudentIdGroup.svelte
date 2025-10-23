<script lang="ts">
  export let studentIds: string[] = [""];
  export let placeholder: string = "";
  export let label: string = "";
  export let maxLength: number = 9;
  export let required: boolean = true;

  function handleInput(index: number, event: Event) {
    const target = event.target as HTMLInputElement;
    const value = target.value.replace(/\D/g, "");
    studentIds[index] = value.slice(0, maxLength);
    if (value.length === maxLength && index === studentIds.length - 1) {
      studentIds.push("");
    }
  }

  function removeStudentId(index: number) {
    if (studentIds.length > 1) {
      studentIds.splice(index, 1);
    }
  }
</script>

<div class="form-control">
  <div class="space-y-2">
    {#each studentIds as id, index}
      <div class="flex">
        <label class="floating-label w-full block">
          <span>{label}</span>
          <input
            type="text"
            inputmode="numeric"
            placeholder={placeholder}
            class="input input-bordered w-full"
            bind:value={studentIds[index]}
            oninput={(e) => handleInput(index, e)}
            maxlength={maxLength}
            {required}
          />
        </label>
        {#if studentIds.length > 1}
          <button
            type="button"
            class="btn btn-square btn-outline btn-error"
            onclick={() => removeStudentId(index)}
            aria-label="Xóa"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        {/if}
      </div>
    {/each}
  </div>
</div>

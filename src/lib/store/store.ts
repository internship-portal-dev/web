import {writable} from 'svelte/store';

export const apiErrorMessStore = writable<{mess: string, time: number} | null> (null)
export const AT = writable<string | null> (null)
export const isModalConfirmOpen = writable<boolean>(false)
export const isLoading = writable<boolean>(false)

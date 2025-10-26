import {writable} from 'svelte/store';

export const apiErrorMessStore = writable<{mess: string, time: number} | null> (null)
export const AT = writable<string | null> (null)
export const isLoading = writable<boolean>(false)
export const apiSuccessFalse = writable<string>("")
export const apiSuccessTrue = writable<string>("")

